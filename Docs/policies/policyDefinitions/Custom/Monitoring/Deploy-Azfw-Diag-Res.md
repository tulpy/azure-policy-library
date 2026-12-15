# Enable logging by category group for Firewall (microsoft.network/azurefirewalls) to Log Analytics resource specific

Resource logs should be enabled to track activities and events that take place on your resources and give you visibility and insights into any changes that occur. This policy deploys a diagnostic setting using a category group to route logs to a Log Analytics workspace for Firewall (microsoft.network/azurefirewalls).

| Property | Value |
| :-- | :-- |
| Name | `Deploy-AzFw-Diag-Res` |
| Type | Policy definition |
| Mode | `Indexed` |
| Category | Monitoring |
| Version | `1.0.0` |

## Navigation

- [Effect](#effect)
- [Resource types](#resource-types)
- [Parameters](#parameters)
- [Field aliases](#field-aliases)
- [Policy rule](#policy-rule)

## Effect

The effect is set by the `effect` parameter.

- Default: `AuditIfNotExists`
- Allowed: `DeployIfNotExists`, `AuditIfNotExists`, `Disabled`

Related resource type: `Microsoft.Insights/diagnosticSettings`, checked with an existence condition, deployed from a template when missing.

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Log Analytics Contributor | `92aaf0da-9dab-42b6-94a3-d43ce8d16293` |

## Resource types

| Resource type |
| :-- |
| `microsoft.network/azurefirewalls` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `String` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | Enable or disable the execution of the policy |
| `logAnalytics` | `String` | No | `/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-ae-plat-mgmt-secops/providers/Microsoft.OperationalInsights/workspaces/log-ae-plat-mgmt-dyohjvbyvxvfy` |  | Log Analytics Workspace |
| `diagnosticSettingName` | `String` | No | `setByPolicy-LogAnalytics-ResourceSpecific` |  | Diagnostic Setting Name |
| `resourceLocationList` | `Array` | No | See below |  | Resource Location List to send logs to nearby Log Analytics. A single entry "*" selects all locations (default). |

### `logAnalytics`

- Strong type: `omsWorkspace`

- Assign permissions: Yes

### `resourceLocationList`

- Default value:

```json
[
  "*"
]
```

## Field aliases

- `Microsoft.Insights/diagnosticSettings/logs[*]`
- `microsoft.insights/diagnosticSettings/logs[*].categoryGroup`
- `Microsoft.Insights/diagnosticSettings/logs[*].enabled`
- `Microsoft.Insights/diagnosticSettings/workspaceId`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "microsoft.network/azurefirewalls"
      },
      {
        "anyOf": [
          {
            "equals": "*",
            "value": "[first(parameters('resourceLocationList'))]"
          },
          {
            "field": "location",
            "in": "[parameters('resourceLocationList')]"
          }
        ]
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Insights/diagnosticSettings",
      "existenceCondition": {
        "allOf": [
          {
            "equals": 1,
            "count": {
              "field": "Microsoft.Insights/diagnosticSettings/logs[*]",
              "where": {
                "allOf": [
                  {
                    "field": "Microsoft.Insights/diagnosticSettings/logs[*].enabled",
                    "equals": true
                  },
                  {
                    "field": "microsoft.insights/diagnosticSettings/logs[*].categoryGroup",
                    "equals": "allLogs"
                  }
                ]
              }
            }
          },
          {
            "field": "Microsoft.Insights/diagnosticSettings/workspaceId",
            "equals": "[parameters('logAnalytics')]"
          }
        ]
      },
      "roleDefinitionIds": [
        "/providers/Microsoft.Authorization/roleDefinitions/92aaf0da-9dab-42b6-94a3-d43ce8d16293"
      ],
      "deployment": {
        "properties": {
          "parameters": {
            "resourceName": {
              "value": "[field('name')]"
            },
            "logAnalytics": {
              "value": "[parameters('logAnalytics')]"
            },
            "diagnosticSettingName": {
              "value": "[parameters('diagnosticSettingName')]"
            }
          },
          "mode": "incremental",
          "template": {
            "parameters": {
              "resourceName": {
                "type": "string"
              },
              "logAnalytics": {
                "type": "string"
              },
              "diagnosticSettingName": {
                "type": "string"
              }
            },
            "contentVersion": "1.0.0.0",
            "resources": [
              {
                "type": "microsoft.network/azurefirewalls/providers/diagnosticSettings",
                "properties": {
                  "workspaceId": "[parameters('logAnalytics')]",
                  "metrics": [],
                  "logs": [
                    {
                      "enabled": true,
                      "categoryGroup": "allLogs"
                    }
                  ],
                  "logAnalyticsDestinationType": "Dedicated"
                },
                "apiVersion": "2021-05-01-preview",
                "name": "[concat(parameters('resourceName'), '/', 'Microsoft.Insights/', parameters('diagnosticSettingName'))]"
              }
            ],
            "variables": {},
            "$schema": "https://schema.management.azure.com/schemas/2019-08-01/deploymentTemplate.json#",
            "outputs": {
              "policy": {
                "type": "string",
                "value": "[concat('Diagnostic setting ', parameters('diagnosticSettingName'), ' for type Firewall (microsoft.network/azurefirewalls), resourceName ', parameters('resourceName'), ' to Log Analytics ', parameters('logAnalytics'), ' configured')]"
              }
            }
          }
        }
      }
    }
  }
}
```
