# Deny resource deletion for Recovery Services Vaults

This policy denies resource deletion for Recovery Services Vaults.

| Property | Value |
| :-- | :-- |
| Name | `Deny-Delete-Recovery-Services-Vaults` |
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
| `Microsoft.RecoveryServices/vaults` |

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
        "equals": "Microsoft.RecoveryServices/vaults"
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
