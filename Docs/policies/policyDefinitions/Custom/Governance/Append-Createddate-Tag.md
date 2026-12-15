# Append CreatedDate Tag to all Azure Resources

Creates a CreatedDate tag for each Azure Resource

| Property | Value |
| :-- | :-- |
| Name | `Append-CreatedDate-Tag` |
| Type | Policy definition |
| Mode | `Indexed` |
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
- Allowed: `audit`, `append`, `disabled`

## Resource types

_The policy rule has no explicit `type` condition._

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `string` | No | `audit` | `audit`, `append`, `disabled` | Enable or disable policy enforcement. |

## Policy rule

```json
{
  "if": {
    "field": "tags['CreatedDate']",
    "exists": "false"
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": [
      {
        "field": "tags['CreatedDate']",
        "value": "[utcNow()]"
      }
    ]
  }
}
```
