# Configure virtual network to enable Flow Log and send to storage account and toggle on/off traffic analytics

Traffic analytics and Flow logs can be enabled for all virtual networks hosted in a particular region with the settings provided during policy creation. This policy does not overwrite current setting for virtual networks that already have these feature enabled. Traffic analytics is a cloud-based solution that provides visibility into user and application activity in cloud networks.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-Vnet-Flow-Logs` |
| Type | Policy definition |
| Mode | `All` |
| Category | Network |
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

Related resource type: `Microsoft.Network/networkWatchers/flowlogs`, checked with an existence condition, deployed from a template when missing.

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Contributor | `b24988ac-6180-42a0-ab88-20f7382dd24c` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/virtualNetworks` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `String` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | Enable or disable the execution of the policy |
| `logAnalytics` | `String` | Yes |  |  | Select Log Analytics workspace from dropdown list. If this workspace is outside of the scope of the assignment you must manually grant 'Log Analytics Contributor' permissions (or similar) to the policy assignment's principal ID. |
| `workspaceRegion` | `String` | Yes |  |  | Log Analytics workspace region |
| `vnetRegion` | `String` | Yes |  |  | Configures for virtual network in the selected region only. |
| `storageId` | `String` | Yes |  |  | The resource id of storage account where flowlogs will be sent to. It will be used for deployment purposes only. Make sure this storage account is located in the same region as the Vnet. |
| `retentionDays` | `String` | No | `30` |  | The number of days for which flowlog data will be retained in storage account. If you want to retain data forever and do not want to apply any retention policy, set retention (days) to 0. |
| `networkWatcherName` | `String` | Yes |  |  | The resource id of the network watcher under which the flowLog resources will be created. Make sure it belongs to the same region as the Vnet. |
| `networkWatcherRG` | `String` | No | `NetworkWatcherRG` |  | The name of the resource group where the flowLog resources will be created. This will be used only if a deployment is required. This is the resource group where the Network Watchers are located. |
| `timeInterval` | `String` | No | `60` | `10`, `60` | Traffic analytics processes blobs at the selected frequency. |
| `trafficAnalyticsEnabled` | `Boolean` | No | `true` |  | Flag for enable/disable traffic analytics |

### `logAnalytics`

- Strong type: `omsWorkspace`

### `workspaceRegion`

- Strong type: `location`

### `vnetRegion`

- Strong type: `location`

### `storageId`

- Strong type: `Microsoft.Storage/storageAccounts`

- Assign permissions: Yes

### `networkWatcherName`

- Strong type: `Microsoft.Network/networkWatchers`

### `networkWatcherRG`

- Strong type: `existingResourceGroups`

## Field aliases

- `Microsoft.Network/networkWatchers/flowLogs/enabled`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Network/virtualNetworks"
      },
      {
        "field": "location",
        "equals": "[parameters('vnetRegion')]"
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Network/networkWatchers/flowlogs",
      "existenceCondition": {
        "anyof": [
          {
            "field": "Microsoft.Network/networkWatchers/flowLogs/enabled",
            "equals": "false"
          },
          {
            "allof": [
              {
                "field": "Microsoft.Network/networkWatchers/flowLogs/enabled",
                "equals": "true"
              }
            ]
          }
        ]
      },
      "roleDefinitionIds": [
        "/providers/microsoft.authorization/roleDefinitions/b24988ac-6180-42a0-ab88-20f7382dd24c"
      ],
      "name": "[if(empty(coalesce(field('Microsoft.Network/virtualNetworks/flowLogs[*].id'))), 'null/null', concat(split(first(field('Microsoft.Network/virtualNetworks/flowLogs[*].id')), '/')[8], '/', split(first(field('Microsoft.Network/virtualNetworks/flowLogs[*].id')), '/')[10]))]",
      "deployment": {
        "properties": {
          "parameters": {
            "location": {
              "value": "[field('location')]"
            },
            "logAnalytics": {
              "value": "[parameters('logAnalytics')]"
            },
            "workspaceRegion": {
              "value": "[parameters('workspaceRegion')]"
            },
            "storageId": {
              "value": "[parameters('storageId')]"
            },
            "retentionDays": {
              "value": "[parameters('retentionDays')]"
            },
            "networkWatcherName": {
              "value": "[if(empty(coalesce(field('Microsoft.Network/virtualNetworks/flowLogs'))), last(split(parameters('networkWatcherName'), '/')), split(first(field('Microsoft.Network/virtualNetworks/flowLogs[*].id')), '/')[8])]"
            },
            "networkWatcherRG": {
              "value": "[if(empty(coalesce(field('Microsoft.Network/virtualNetworks/flowLogs'))), parameters('networkWatcherRG'), split(first(field('Microsoft.Network/virtualNetworks/flowLogs[*].id')), '/')[4])]"
            },
            "targetResource": {
              "value": "[concat(resourceGroup().id, '/providers/Microsoft.Network/virtualNetworks/', field('name'))]"
            },
            "flowlogName": {
              "value": "[if(empty(coalesce(field('Microsoft.Network/virtualNetworks/flowLogs'))), concat(take(concat(field('name'), '-', resourceGroup().name), 72), '-', 'flowlog'), split(first(field('Microsoft.Network/virtualNetworks/flowLogs[*].id')), '/')[10])]"
            },
            "timeInterval": {
              "value": "[parameters('timeInterval')]"
            },
            "trafficAnalyticsEnabled": {
              "value": "[parameters('trafficAnalyticsEnabled')]"
            }
          },
          "mode": "incremental",
          "template": {
            "parameters": {
              "location": {
                "type": "string"
              },
              "logAnalytics": {
                "type": "string"
              },
              "workspaceRegion": {
                "type": "string"
              },
              "storageId": {
                "type": "string"
              },
              "retentionDays": {
                "type": "string"
              },
              "networkWatcherName": {
                "type": "string"
              },
              "networkWatcherRG": {
                "type": "string"
              },
              "targetResource": {
                "type": "string"
              },
              "flowlogName": {
                "type": "string"
              },
              "timeInterval": {
                "type": "string"
              },
              "trafficAnalyticsEnabled": {
                "type": "bool"
              }
            },
            "contentVersion": "1.0.0.0",
            "resources": [
              {
                "resourceGroup": "[parameters('networkWatcherRG')]",
                "type": "Microsoft.Resources/deployments",
                "properties": {
                  "parameters": {},
                  "mode": "incremental",
                  "template": {
                    "parameters": {},
                    "contentVersion": "1.0.0.0",
                    "resources": [
                      {
                        "type": "Microsoft.Network/networkWatchers/flowLogs",
                        "properties": {
                          "enabled": "true",
                          "retentionPolicy": {
                            "enabled": "true",
                            "days": "[parameters('retentionDays')]"
                          },
                          "flowAnalyticsConfiguration": {
                            "networkWatcherFlowAnalyticsConfiguration": "[if(parameters('trafficAnalyticsEnabled'), createObject('enabled', parameters('trafficAnalyticsEnabled'), 'workspaceRegion', parameters('workspaceRegion'), 'logAnalytics', parameters('logAnalytics'), 'trafficAnalyticsInterval', parameters('timeInterval')), json('{}'))]"
                          },
                          "targetResourceId": "[parameters('targetResource')]",
                          "storageId": "[parameters('storageId')]",
                          "format": {
                            "type": "JSON",
                            "version": 2
                          }
                        },
                        "location": "[parameters('location')]",
                        "apiVersion": "2023-09-01",
                        "name": "[concat(parameters('networkWatcherName'), '/', parameters('flowlogName'))]"
                      }
                    ],
                    "$schema": "http://schema.management.azure.com/schemas/2015-01-01/deploymentTemplate.json#"
                  }
                },
                "apiVersion": "2022-09-01",
                "name": "[concat('flowlogDeployment-', uniqueString(parameters('flowlogName')))]"
              }
            ],
            "$schema": "http://schema.management.azure.com/schemas/2015-01-01/deploymentTemplate.json#"
          }
        }
      },
      "resourceGroupName": "[if(empty(coalesce(field('Microsoft.Network/virtualNetworks/flowLogs'))), parameters('networkWatcherRG'), split(first(field('Microsoft.Network/virtualNetworks/flowLogs[*].id')), '/')[4])]"
    }
  }
}
```
