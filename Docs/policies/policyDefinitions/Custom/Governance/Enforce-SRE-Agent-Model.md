# SRE Agent should use only approved AI model providers

Audits or denies Microsoft.App/agents resources without an explicitly configured approved default AI model provider. Assign Audit first to inventory existing agents before enforcing Deny.

| Property | Value |
| :-- | :-- |
| Name | `Enforce-SRE-Agent-Model` |
| Type | Policy definition |
| Mode | `All` |
| Category | Governance |
| Version | `1.0.0` |

## Navigation

- [Effect](#effect)
- [Resource types](#resource-types)
- [Parameters](#parameters)
- [Field aliases](#field-aliases)
- [Policy rule](#policy-rule)

## Effect

The effect is set by the `effect` parameter.

- Default: `Audit`
- Allowed: `Audit`, `Deny`, `Disabled`

## Resource types

| Resource type |
| :-- |
| `Microsoft.App/agents` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `allowedModelProviders` | `Array` | No | See below |  | The SRE Agent default model providers that are permitted. The control plane currently represents Azure AI Foundry as MicrosoftFoundry. |
| `effect` | `String` | No | `Audit` | `Audit`, `Deny`, `Disabled` | Audit, Deny, or disable the policy. |

### `allowedModelProviders`

- Default value:

```json
[
  "MicrosoftFoundry"
]
```

## Field aliases

- `Microsoft.App/agents/defaultModel.provider`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "equals": "Microsoft.App/agents"
      },
      {
        "anyOf": [
          {
            "field": "Microsoft.App/agents/defaultModel.provider",
            "exists": "false"
          },
          {
            "field": "Microsoft.App/agents/defaultModel.provider",
            "notIn": "[parameters('allowedModelProviders')]"
          }
        ]
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]"
  }
}
```
