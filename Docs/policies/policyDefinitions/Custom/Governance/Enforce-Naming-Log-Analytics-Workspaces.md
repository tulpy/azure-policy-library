# Enforce Naming for Log Analytics Workspaces

This policy enforces naming for Log Analytics Workspaces

| Property | Value |
| :-- | :-- |
| Name | `Enforce-Naming-Log-Analytics-Workspaces` |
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
| `Microsoft.OperationalInsights/workspaces` |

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
        "equals": "Microsoft.OperationalInsights/workspaces"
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
