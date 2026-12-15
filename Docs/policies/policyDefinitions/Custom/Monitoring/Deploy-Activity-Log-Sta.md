# Deploy Diagnostic Settings for Activity Log to Azure Storage

Ensures that Activity Log Diagnostics settings are set to push logs into a Storage Account for Long term retention.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-Activity-Log-Sta` |
| Type | Policy definition |
| Mode | `All` |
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
| Contributor | `b24988ac-6180-42a0-ab88-20f7382dd24c` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.Resources/subscriptions` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `storageId` | `String` | Yes |  |  | Select Storage account from dropdown list. If this account is outside of the scope of the assignment you must manually grant 'Contributor' permissions (or similar) to the policy assignment's principal ID. |
| `effect` | `String` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | Enable or disable policy deployment. |

### `storageId`

- Strong type: `Microsoft.Storage/storageAccounts`

## Field aliases

- `Microsoft.Insights/diagnosticSettings/storageAccountId`

## Policy rule

```json
{
  "if": {
    "field": "type",
    "equals": "Microsoft.Resources/subscriptions"
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Insights/diagnosticSettings",
      "existenceCondition": {
        "allOf": [
          {
            "field": "Microsoft.Insights/diagnosticSettings/storageAccountId",
            "equals": "[parameters('storageId')]"
          }
        ]
      },
      "roleDefinitionIds": [
        "/providers/Microsoft.Authorization/roleDefinitions/b24988ac-6180-42a0-ab88-20f7382dd24c"
      ],
      "deployment": {
        "properties": {
          "parameters": {
            "storageId": {
              "value": "[parameters('storageId')]"
            }
          },
          "mode": "incremental",
          "template": {
            "parameters": {
              "storageId": {
                "type": "string"
              }
            },
            "contentVersion": "1.0.0.0",
            "resources": [
              {
                "type": "Microsoft.Insights/diagnosticSettings",
                "properties": {
                  "logs": [
                    {
                      "category": "Administrative",
                      "enabled": true
                    },
                    {
                      "category": "Security",
                      "enabled": true
                    },
                    {
                      "category": "ServiceHealth",
                      "enabled": true
                    },
                    {
                      "category": "Alert",
                      "enabled": true
                    },
                    {
                      "category": "Recommendation",
                      "enabled": true
                    },
                    {
                      "category": "Policy",
                      "enabled": true
                    },
                    {
                      "category": "Autoscale",
                      "enabled": true
                    },
                    {
                      "category": "ResourceHealth",
                      "enabled": true
                    }
                  ],
                  "storageAccountId": "[parameters('storageId')]"
                },
                "location": "Global",
                "apiVersion": "2021-05-01-preview",
                "name": "activityLogsToAzureStorage"
              }
            ],
            "variables": {},
            "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#",
            "outputs": {}
          }
        },
        "location": "australiaeast"
      },
      "existenceScope": "Subscription",
      "deploymentScope": "Subscription"
    }
  }
}
```
