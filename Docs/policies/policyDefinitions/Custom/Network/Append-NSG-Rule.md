# Append NSG Rule

This Policy will append an NSG rule to newly deployed NSGs.

| Property | Value |
| :-- | :-- |
| Name | `Append-NSG-Rule` |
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

- Default: `audit`
- Allowed: `audit`, `append`, `disabled`

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/networkSecurityGroups` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `name` | `String` | Yes |  |  | This is the name of the security rule itself. |
| `destinationAddressPrefix` | `Array` | Yes |  |  | The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. |
| `destinationPortRange` | `Array` | Yes |  |  | The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports. |
| `sourceAddressPrefix` | `Array` | Yes |  |  | The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from. |
| `direction` | `String` | Yes |  |  | The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic. - Inbound or Outbound |
| `protocol` | `String` | Yes |  |  | Network protocol this rule applies to. - Tcp, Udp, Icmp, Esp, *, Ah |
| `priority` | `String` | Yes |  |  | The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule. |
| `sourcePortRange` | `Array` | Yes |  |  | The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports. |
| `access` | `String` | Yes |  |  | The network traffic is allowed or denied. - Allow or Deny |
| `effect` | `string` | No | `audit` | `audit`, `append`, `disabled` | Enable or disable policy enforcement. |

## Field aliases

- `Microsoft.Network/networkSecurityGroups/securityRules[*]`
- `Microsoft.Network/networkSecurityGroups/securityRules[*].access`
- `Microsoft.Network/networkSecurityGroups/securityRules[*].direction`
- `Microsoft.Network/networkSecurityGroups/securityRules[*].name`
- `Microsoft.Network/networkSecurityGroups/securityRules[*].priority`
- `Microsoft.Network/networkSecurityGroups/securityRules[*].protocol`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Network/networkSecurityGroups"
      },
      {
        "equals": 0,
        "count": {
          "field": "Microsoft.Network/networkSecurityGroups/securityRules[*]",
          "where": {
            "allOf": [
              {
                "field": "Microsoft.Network/networkSecurityGroups/securityRules[*].name",
                "equals": "[parameters('name')]"
              },
              {
                "field": "Microsoft.Network/networkSecurityGroups/securityRules[*].protocol",
                "equals": "[parameters('protocol')]"
              },
              {
                "anyOf": [
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].sourcePortRange'), parameters('sourcePortRange'))]"
                  },
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].sourcePortRanges'), parameters('sourcePortRange'))]"
                  }
                ]
              },
              {
                "anyOf": [
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].destinationPortRange'), parameters('destinationPortRange'))]"
                  },
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].destinationPortRanges'), parameters('destinationPortRange'))]"
                  }
                ]
              },
              {
                "anyOf": [
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].sourceAddressPrefix'), parameters('sourceAddressPrefix'))]"
                  },
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].sourceAddressPrefixes'), parameters('sourceAddressPrefix'))]"
                  }
                ]
              },
              {
                "anyOf": [
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].destinationAddressPrefix'), parameters('destinationAddressPrefix'))]"
                  },
                  {
                    "equals": true,
                    "value": "[equals(current('Microsoft.Network/networkSecurityGroups/securityRules[*].destinationAddressPrefixes'), parameters('destinationAddressPrefix'))]"
                  }
                ]
              },
              {
                "field": "Microsoft.Network/networkSecurityGroups/securityRules[*].access",
                "equals": "[parameters('access')]"
              },
              {
                "field": "Microsoft.Network/networkSecurityGroups/securityRules[*].priority",
                "equals": "[parameters('priority')]"
              },
              {
                "field": "Microsoft.Network/networkSecurityGroups/securityRules[*].direction",
                "equals": "[parameters('direction')]"
              }
            ]
          }
        }
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": [
      {
        "field": "Microsoft.Network/networkSecurityGroups/securityRules[*]",
        "value": {
          "properties": {
            "destinationAddressPrefix": "[if(equals(length(parameters('destinationAddressPrefix')), 1), parameters('destinationAddressPrefix')[0], json('null'))]",
            "destinationPortRange": "[if(equals(length(parameters('destinationPortRange')), 1), parameters('destinationPortRange')[0], json('null'))]",
            "sourceAddressPrefix": "[if(equals(length(parameters('sourceAddressPrefix')), 1), parameters('sourceAddressPrefix')[0], json('null'))]",
            "direction": "[parameters('direction')]",
            "protocol": "[parameters('protocol')]",
            "priority": "[parameters('priority')]",
            "sourcePortRange": "[if(equals(length(parameters('sourcePortRange')), 1), parameters('sourcePortRange')[0], json('null'))]",
            "access": "[parameters('access')]",
            "sourceAddressPrefixes": "[if(greater(length(parameters('sourceAddressPrefix')), 1), parameters('sourceAddressPrefix'), json('null'))]",
            "destinationAddressPrefixes": "[if(greater(length(parameters('destinationAddressPrefix')), 1), parameters('destinationAddressPrefix'), json('null'))]",
            "destinationPortRanges": "[if(greater(length(parameters('destinationPortRange')), 1), parameters('destinationPortRange'), json('null'))]",
            "sourcePortRanges": "[if(greater(length(parameters('sourcePortRange')), 1), parameters('sourcePortRange'), json('null'))]"
          },
          "name": "[parameters('name')]"
        }
      }
    ]
  }
}
```
