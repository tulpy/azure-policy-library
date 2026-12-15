# Configure Azure SQL Managed Instances to use private DNS zones

Use private DNS zones to override the DNS resolution for a private endpoint. A private DNS zone links to your virtual network to resolve to Azure SQL MI namespaces. Learn more at: https://docs.microsoft.com/azure/service-bus-messaging/private-link-service.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-Private-DNS-Zones-AzureSQLMI` |
| Type | Policy definition |
| Mode | `Indexed` |
| Category | SQL |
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

Related resource type: `Microsoft.Network/privateEndpoints/privateDnsZoneGroups`, deployed from a template when missing.

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Network Contributor | `4d97b98b-1d4f-4787-a291-c67834d212e7` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/privateEndpoints` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `String` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | Enable or disable the execution of the policy |
| `privateDnsZoneId` | `String` | Yes |  |  | Specifies the private DNS zone to use to configure private endpoint |

### `privateDnsZoneId`

- Strong type: `Microsoft.Network/privateDnsZones`

## Field aliases

- `Microsoft.Network/privateEndpoints/privateLinkServiceConnections[*].groupIds[*]`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Network/privateEndpoints"
      },
      {
        "count": {
          "field": "Microsoft.Network/privateEndpoints/privateLinkServiceConnections[*].groupIds[*]",
          "where": {
            "field": "Microsoft.Network/privateEndpoints/privateLinkServiceConnections[*].groupIds[*]",
            "equals": "managedInstance"
          }
        },
        "greaterOrEquals": 1
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Network/privateEndpoints/privateDnsZoneGroups",
      "roleDefinitionIds": [
        "/providers/Microsoft.Authorization/roleDefinitions/4d97b98b-1d4f-4787-a291-c67834d212e7"
      ],
      "deployment": {
        "properties": {
          "parameters": {
            "location": {
              "value": "[field('location')]"
            },
            "privateDnsZoneId": {
              "value": "[parameters('privateDnsZoneId')]"
            },
            "privateEndpointName": {
              "value": "[field('name')]"
            }
          },
          "mode": "incremental",
          "template": {
            "parameters": {
              "location": {
                "type": "string"
              },
              "privateDnsZoneId": {
                "type": "string"
              },
              "privateEndpointName": {
                "type": "string"
              }
            },
            "contentVersion": "1.0.0.0",
            "resources": [
              {
                "type": "Microsoft.Network/privateEndpoints/privateDnsZoneGroups",
                "properties": {
                  "privateDnsZoneConfigs": [
                    {
                      "properties": {
                        "privateDnsZoneId": "[parameters('privateDnsZoneId')]"
                      },
                      "name": "managedInstance-privateDnsZone"
                    }
                  ]
                },
                "location": "[parameters('location')]",
                "apiVersion": "2020-03-01",
                "name": "[concat(parameters('privateEndpointName'), '/deployedByPolicy')]"
              }
            ],
            "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#"
          }
        }
      }
    }
  }
}
```
