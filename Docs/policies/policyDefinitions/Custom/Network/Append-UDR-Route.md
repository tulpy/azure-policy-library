# Deploy a default route to all route tables

This policy deploys a default route to all route tables.

| Property | Value |
| :-- | :-- |
| Name | `Append-UDR-Route` |
| Type | Policy definition |
| Mode | `Indexed` |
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

- Default: `audit`
- Allowed: `deny`, `audit`, `disabled`, `modify`

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Network Contributor | `4d97b98b-1d4f-4787-a291-c67834d212e7` |

Modify operations:

| Operation | Field |
| :-- | :-- |
| `add` | `Microsoft.Network/routeTables/routes[*]` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/routeTables` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `string` | No | `audit` | `deny`, `audit`, `disabled`, `modify` | set the execution effect of the policy |
| `addressPrefix` | `string` | Yes |  |  | The destination IP address range in CIDR notation that this Policy checks for within the UDR. Example: 0.0.0.0/0 to check for the presence of a default route. |
| `nextHopIpAddress` | `string` | Yes |  |  | The IP address packets should be forwarded to. |
| `nextHopType` | `string` | Yes |  | `VnetLocal`, `VirtualNetworkGateway`, `Internet`, `VirtualAppliance`, `None` | The next hope type that the policy checks for within the inspected route. The value can be Virtual Network, Virtual Network Gateway, Internet, Virtual Appliance, or None. |
| `routename` | `string` | Yes |  |  | The name of the route. |

## Field aliases

- `Microsoft.Network/routeTables/routes[*]`
- `Microsoft.Network/routeTables/routes[*].addressPrefix`
- `Microsoft.Network/routeTables/routes[*].nextHopIpAddress`
- `Microsoft.Network/routeTables/routes[*].nextHopType`
- `Microsoft.Network/routeTables/subnets[*]`
- `Microsoft.Network/routeTables/subnets[*].name`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Network/routeTables"
      },
      {
        "equals": 0,
        "count": {
          "field": "Microsoft.Network/routeTables/routes[*]",
          "where": {
            "allOf": [
              {
                "field": "Microsoft.Network/routeTables/routes[*].addressPrefix",
                "equals": "[parameters('addressPrefix')]"
              },
              {
                "field": "Microsoft.Network/routeTables/routes[*].nextHopType",
                "equals": "[parameters('nextHopType')]"
              },
              {
                "field": "Microsoft.Network/routeTables/routes[*].nextHopIpAddress",
                "equals": "[parameters('nextHopIpAddress')]"
              }
            ]
          }
        }
      },
      {
        "equals": "0.0.0.0/0",
        "value": "[parameters('addressPrefix')]"
      },
      {
        "equals": 0,
        "count": {
          "field": "Microsoft.Network/routeTables/subnets[*]",
          "where": {
            "field": "Microsoft.Network/routeTables/subnets[*].name",
            "in": [
              "GatewaySubnet"
            ]
          }
        }
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "roleDefinitionIds": [
        "/providers/microsoft.authorization/roleDefinitions/4d97b98b-1d4f-4787-a291-c67834d212e7"
      ],
      "operations": [
        {
          "field": "Microsoft.Network/routeTables/routes[*]",
          "value": {
            "properties": {
              "addressPrefix": "[parameters('addressPrefix')]",
              "nextHopIpAddress": "[parameters('nextHopIpAddress')]",
              "nextHopType": "[parameters('nextHopType')]"
            },
            "name": "[parameters('routename')]"
          },
          "operation": "add"
        }
      ],
      "conflictEffect": "deny"
    }
  }
}
```
