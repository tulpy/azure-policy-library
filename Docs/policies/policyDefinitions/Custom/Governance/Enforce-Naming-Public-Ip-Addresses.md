# Enforce Naming for Public IP Addresses

This policy enforces naming for Public IP Addresses

| Property | Value |
| :-- | :-- |
| Name | `Enforce-Naming-Public-IP-Addresses` |
| Type | Policy definition |
| Mode | `All` |
| Category | Governance |
| Version | `1.0.0` |

## Navigation

- [Effect](#effect)
- [Resource types](#resource-types)
- [Parameters](#parameters)
- [Policy rule](#policy-rule)

## Effect

The effect is set by the `effect` parameter.

- Default: `audit`
- Allowed: `audit`, `Deny`, `disabled`

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/publicIPAddresses` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `namingPrefix` | `string` | Yes |  |  | The naming prefix for Azure Resources. |
| `effect` | `string` | No | `audit` | `audit`, `Deny`, `disabled` | Enable or disable policy enforcement. |

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Network/publicIPAddresses"
      },
      {
        "field": "name",
        "notLike": "[parameters('namingPrefix')]"
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]"
  }
}
```
