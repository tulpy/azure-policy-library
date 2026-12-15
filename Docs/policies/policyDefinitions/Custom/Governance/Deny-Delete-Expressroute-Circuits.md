# Deny resource deletion for ExpressRoute Circuits

This policy denies resource deletion for ExpressRoute Circuits.

| Property | Value |
| :-- | :-- |
| Name | `Deny-Delete-ExpressRoute-Circuits` |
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

- Default: `auditAction`
- Allowed: `DenyAction`, `auditAction`, `Disabled`

## Resource types

| Resource type |
| :-- |
| `Microsoft.Network/expressRouteCircuits` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `environmentTagValue` | `String` | Yes |  |  | The environment tag value. |
| `effect` | `string` | No | `auditAction` | `DenyAction`, `auditAction`, `Disabled` | Enable or disable the execution of the policy |

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.Network/expressRouteCircuits"
      },
      {
        "field": "tags.environment",
        "equals": "[parameters('environmentTagValue')]"
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "actionNames": [
        "delete"
      ],
      "cascadeBehaviors": {
        "resourceGroup": "deny"
      }
    }
  }
}
```
