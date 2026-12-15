# Require a tag on an Azure Subscription

Enforces existence of a tag on an Azure Subscription.

| Property | Value |
| :-- | :-- |
| Name | `Enforce-Subscription-Tag` |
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
- Allowed: `audit`, `deny`, `disabled`

## Resource types

| Resource type |
| :-- |
| `Microsoft.Resources/subscriptions` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `tagName` | `String` | Yes |  |  | Name of the tag, such as 'environment' |
| `effect` | `string` | No | `audit` | `audit`, `deny`, `disabled` | Enable or disable policy enforcement. |

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Resources/subscriptions"
      },
      {
        "field": "[concat('tags[', parameters('tagName'), ']')]",
        "exists": "false"
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]"
  }
}
```
