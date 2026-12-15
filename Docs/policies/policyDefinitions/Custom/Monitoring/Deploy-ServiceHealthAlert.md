# Deploy Service Health Alert for Subscription

Deploy Service Health Alert for a given region, incident type and list of impacted services.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-ServiceHealthAlert` |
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

Related resource type: `Microsoft.Insights/activityLogAlerts`, checked with an existence condition, deployed from a template when missing.

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Contributor | `b24988ac-6180-42a0-ab88-20f7382dd24c` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.resources/subscriptions` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `String` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | Enable or disable the execution of the Policy. |
| `actionGroupId` | `string` | Yes |  |  | Id for the Action group. |
| `serviceHealthAlertName` | `string` | Yes |  |  | Name for the Activity log alert. |
| `impactedServices` | `array` | No | See below |  | List of impacted service names |
| `impactedRegions` | `array` | No | See below |  | List of impacted regions |
| `serviceHealthAlertRGLocation` | `string` | No | `australiaEast` |  | This is the location of the Resource Group where to store the alert. |
| `serviceHealthAlertRG` | `string` | Yes |  |  | This is the name of the Resource Group that will contain the Service Health alert resource. |

### `actionGroupId`

- Strong type: `microsoft.insights/actiongroups`

### `impactedServices`

- Default value:

```json
[
  "Automation",
  "Azure Active Directory",
  "Azure DNS",
  "Azure Monitor",
  "Azure Policy",
  "Azure Resource Manager",
  "Backup",
  "Diagnostic Logs",
  "ExpressRoute \\ ExpressRoute Circuits",
  "ExpressRoute \\ ExpressRoute Gateways",
  "Load Balancer",
  "Log Analytics",
  "Microsoft Azure portal",
  "Multi-Factor Authentication",
  "Network Infrastructure",
  "Network Watcher",
  "Security Center",
  "Storage",
  "Virtual Machine Scale Sets",
  "Virtual Machines",
  "Virtual Network",
  "VPN Gateway",
  "Application Gateway",
  "Azure Database for PostgreSQL",
  "Azure Database for MySQL",
  "Azure Bot Service",
  "Azure Databricks",
  "Azure Data Lake Storage Gen1",
  "Azure Data Lake Storage Gen2",
  "Azure DevOps",
  "Azure DDoS Protection",
  "Azure DevOps \\ Pipelines",
  "Azure DevOps \\ Artifacts",
  "Azure DevOps \\ Repos",
  "Azure Firewall",
  "Azure Kubernetes Service (AKS)",
  "Azure Reservations",
  "Cloud Services",
  "Container Registry",
  "Event Hubs",
  "Key Vault",
  "Redis Cache",
  "VPN Gateway \\ Virtual WAN"
]
```

### `impactedRegions`

- Default value:

```json
[
  "Global",
  "Australia East"
]
```

### `serviceHealthAlertRGLocation`

- Strong type: `location`

## Field aliases

- `Microsoft.Insights/ActivityLogAlerts/condition.allOf[*]`
- `Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].containsAny`
- `Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].equals`
- `Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].field`
- `Microsoft.Insights/ActivityLogAlerts/enabled`

## Policy rule

```json
{
  "if": {
    "field": "type",
    "equals": "Microsoft.resources/subscriptions"
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Insights/activityLogAlerts",
      "existenceCondition": {
        "allOf": [
          {
            "field": "Microsoft.Insights/ActivityLogAlerts/enabled",
            "equals": "true"
          },
          {
            "equals": 3,
            "count": {
              "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*]",
              "where": {
                "anyOf": [
                  {
                    "allOf": [
                      {
                        "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].field",
                        "equals": "category"
                      },
                      {
                        "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].equals",
                        "equals": "ServiceHealth"
                      }
                    ]
                  },
                  {
                    "allOf": [
                      {
                        "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].field",
                        "equals": "properties.impactedServices[*].ServiceName"
                      },
                      {
                        "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].containsAny",
                        "exists": true
                      }
                    ]
                  },
                  {
                    "allOf": [
                      {
                        "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].field",
                        "equals": "properties.impactedServices[*].ImpactedRegions[*].RegionName"
                      },
                      {
                        "field": "Microsoft.Insights/ActivityLogAlerts/condition.allOf[*].containsAny",
                        "exists": true
                      }
                    ]
                  }
                ]
              }
            }
          }
        ]
      },
      "roleDefinitionIds": [
        "/providers/Microsoft.Authorization/roleDefinitions/b24988ac-6180-42a0-ab88-20f7382dd24c"
      ],
      "deployment": {
        "subscriptionId": "[subscription().id]",
        "properties": {
          "parameters": {
            "actionGroupId": {
              "value": "[parameters('actionGroupId')]"
            },
            "serviceHealthAlertName": {
              "value": "[parameters('serviceHealthAlertName')]"
            },
            "impactedServices": {
              "value": "[parameters('impactedServices')]"
            },
            "impactedRegions": {
              "value": "[parameters('impactedRegions')]"
            },
            "serviceHealthAlertRGLocation": {
              "value": "[parameters('serviceHealthAlertRGLocation')]"
            },
            "serviceHealthAlertRG": {
              "value": "[parameters('serviceHealthAlertRG')]"
            }
          },
          "mode": "incremental",
          "template": {
            "parameters": {
              "actionGroupId": {
                "type": "string"
              },
              "serviceHealthAlertName": {
                "type": "string"
              },
              "impactedServices": {
                "type": "array"
              },
              "impactedRegions": {
                "type": "array"
              },
              "serviceHealthAlertRGLocation": {
                "type": "string"
              },
              "serviceHealthAlertRG": {
                "type": "string"
              }
            },
            "contentVersion": "1.0.0.0",
            "resources": [
              {
                "type": "Microsoft.Resources/resourceGroups",
                "properties": {},
                "location": "[parameters('serviceHealthAlertRGLocation')]",
                "apiVersion": "2020-06-01",
                "name": "[parameters('serviceHealthAlertRG')]"
              },
              {
                "resourceGroup": "[parameters('serviceHealthAlertRG')]",
                "type": "Microsoft.Resources/deployments",
                "properties": {
                  "parameters": {
                    "actionGroupId": {
                      "value": "[parameters('actionGroupId')]"
                    },
                    "serviceHealthAlertName": {
                      "value": "[parameters('serviceHealthAlertName')]"
                    },
                    "impactedServices": {
                      "value": "[parameters('impactedServices')]"
                    },
                    "impactedRegions": {
                      "value": "[parameters('impactedRegions')]"
                    }
                  },
                  "mode": "Incremental",
                  "template": {
                    "parameters": {
                      "actionGroupId": {
                        "type": "string"
                      },
                      "serviceHealthAlertName": {
                        "type": "string"
                      },
                      "impactedServices": {
                        "type": "array"
                      },
                      "impactedRegions": {
                        "type": "array"
                      }
                    },
                    "contentVersion": "1.0.0.0",
                    "resources": [
                      {
                        "type": "Microsoft.Insights/activityLogAlerts",
                        "properties": {
                          "description": "Service Health alerts for all incident types and specific services/regions",
                          "enabled": true,
                          "condition": {
                            "allOf": [
                              {
                                "field": "category",
                                "equals": "ServiceHealth"
                              },
                              {
                                "field": "properties.impactedServices[*].ServiceName",
                                "containsAny": "[parameters('impactedServices')]"
                              },
                              {
                                "field": "properties.impactedServices[*].ImpactedRegions[*].RegionName",
                                "containsAny": "[parameters('impactedRegions')]"
                              }
                            ]
                          },
                          "scopes": [
                            "[subscription().id]"
                          ],
                          "actions": {
                            "actionGroups": [
                              {
                                "actionGroupId": "[parameters('actionGroupId')]"
                              }
                            ]
                          }
                        },
                        "location": "Global",
                        "apiVersion": "2017-04-01",
                        "name": "[parameters('serviceHealthAlertName')]"
                      }
                    ],
                    "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#"
                  }
                },
                "apiVersion": "2020-06-01",
                "name": "nestedDeployment",
                "dependsOn": [
                  "[resourceId('Microsoft.Resources/resourceGroups', parameters('serviceHealthAlertRG'))]"
                ]
              }
            ],
            "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#"
          }
        },
        "location": "westeurope"
      },
      "existenceScope": "Subscription",
      "deploymentScope": "Subscription"
    }
  }
}
```
