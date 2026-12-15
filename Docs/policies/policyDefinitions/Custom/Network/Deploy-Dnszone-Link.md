# Deploy Private DNS Zone Virtual Network Link

Create a Private DNS Zone Virtual Network Link to the DNS Server Virtual Network if it doesn't exist.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-DNSZone-Link` |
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

Related resource type: `Microsoft.Network/privateDnsZones/virtualNetworkLinks`, checked with an existence condition, deployed from a template when missing.

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Private DNS Zone Contributor | `b12aa53e-6015-4669-85d0-8515ebb3ae7f` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/privateDnsZones` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `registrationEnabled` | `Boolean` | No | `false` |  | Enables automatic DNS registration in the zone for the linked vNet. |
| `virtualNetworkResourceId` | `string` | No | `""` |  | Resource ID of a vNet to link. The format must be: '/subscriptions/{subscription id}/resourceGroups/{resourceGroup name}/providers/Microsoft.Network/virtualNetworks/{virtual network name}' |
| `effect` | `string` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | Enable or disable policy deployment. |

## Field aliases

- `Microsoft.Network/privateDnsZones/virtualNetworkLinks/virtualNetwork.id`

## Policy rule

```json
{
  "if": {
    "field": "type",
    "equals": "Microsoft.Network/privateDnsZones"
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Network/privateDnsZones/virtualNetworkLinks",
      "existenceCondition": {
        "allOf": [
          {
            "field": "type",
            "equals": "Microsoft.Network/privateDnsZones/virtualNetworkLinks"
          },
          {
            "field": "Microsoft.Network/privateDnsZones/virtualNetworkLinks/virtualNetwork.id",
            "equals": "[parameters('virtualNetworkResourceId')]"
          }
        ]
      },
      "roleDefinitionIds": [
        "/providers/microsoft.authorization/roleDefinitions/b12aa53e-6015-4669-85d0-8515ebb3ae7f"
      ],
      "deployment": {
        "properties": {
          "parameters": {
            "registrationEnabled": {
              "value": "[parameters('registrationEnabled')]"
            },
            "virtualNetworkResourceId": {
              "value": "[parameters('virtualNetworkResourceId')]"
            },
            "privateDnsZoneName": {
              "value": "[field('name')]"
            }
          },
          "mode": "incremental",
          "template": {
            "parameters": {
              "registrationEnabled": {
                "type": "bool"
              },
              "virtualNetworkResourceId": {
                "type": "string"
              },
              "privateDnsZoneName": {
                "type": "String"
              }
            },
            "contentVersion": "1.0.0.0",
            "resources": [
              {
                "type": "Microsoft.Network/privateDnsZones/virtualNetworkLinks",
                "properties": {
                  "registrationEnabled": "[parameters('registrationEnabled')]",
                  "virtualNetwork": {
                    "id": "[parameters('virtualNetworkResourceId')]"
                  }
                },
                "location": "global",
                "apiVersion": "2018-09-01",
                "name": "[concat(parameters('privateDnsZoneName'), '/', concat(parameters('privateDnsZoneName'), '-', last(split(parameters('virtualNetworkResourceId'),'/'))))]"
              }
            ],
            "$schema": "http://schema.management.azure.com/schemas/2015-01-01/deploymentTemplate.json#"
          }
        }
      }
    }
  }
}
```
