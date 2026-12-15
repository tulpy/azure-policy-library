# Deploy Microsoft Defender for API Plan

Microsoft Defender for APIs brings new discovery, protection, detection, & response coverage to monitor for common API based attacks & security misconfigurations.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-MDFC-API` |
| Type | Policy definition |
| Mode | `All` |
| Category | Security Center |
| Version | `2.0.0` |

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

Related resource type: `Microsoft.Security/pricings`, checked with an existence condition, deployed from a template when missing.

Remediation needs these role assignments:

| Role | Role definition ID |
| :-- | :-- |
| Owner | `8e3af657-a8ff-443c-a75c-2fe8c4bcb635` |

## Resource types

| Resource type |
| :-- |
| `Microsoft.Resources/subscriptions` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `apiTier` | `string` | No | `Free` | `Standard`, `Free` | Specify whether you want to enable Standard tier for api resource type |
| `effect` | `string` | No | `AuditIfNotExists` | `DeployIfNotExists`, `AuditIfNotExists`, `Disabled` | DeployIfNotExists, AuditIfNotExists or Disabled the execution of the Policy |
| `subPlan` | `string` | No | `P1` | `P1`, `P2`, `P3`, `P4`, `P5` | Specify the pricing plan for Microsoft Defender for APIs. Available options: P1, P2, P3, P4, P5 |

## Field aliases

- `Microsoft.Security/pricings/pricingTier`
- `Microsoft.Security/pricings/subPlan`

## Policy rule

```json
{
  "if": {
    "field": "type",
    "equals": "Microsoft.Resources/subscriptions"
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": {
      "type": "Microsoft.Security/pricings",
      "name": "Api",
      "deploymentScope": "Subscription",
      "existenceScope": "Subscription",
      "roleDefinitionIds": [
        "/providers/Microsoft.Authorization/roleDefinitions/8e3af657-a8ff-443c-a75c-2fe8c4bcb635"
      ],
      "existenceCondition": {
        "allOf": [
          {
            "field": "Microsoft.Security/pricings/pricingTier",
            "equals": "[parameters('apiTier')]"
          },
          {
            "field": "name",
            "equals": "Api"
          },
          {
            "anyOf": [
              {
                "allOf": [
                  {
                    "field": "Microsoft.Security/pricings/pricingTier",
                    "equals": "Standard"
                  },
                  {
                    "field": "Microsoft.Security/pricings/subPlan",
                    "equals": "[parameters('subPlan')]"
                  }
                ]
              },
              {
                "field": "Microsoft.Security/pricings/pricingTier",
                "equals": "Free"
              }
            ]
          }
        ]
      },
      "deployment": {
        "location": "eastus",
        "properties": {
          "mode": "incremental",
          "parameters": {
            "apiTier": {
              "value": "[parameters('apiTier')]"
            },
            "subPlan": {
              "value": "[parameters('subPlan')]"
            }
          },
          "template": {
            "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#",
            "contentVersion": "1.0.0.0",
            "parameters": {
              "apiTier": {
                "type": "string"
              },
              "subPlan": {
                "type": "string"
              }
            },
            "variables": {
              "pricingProperties": "[if(equals(parameters('apiTier'), 'Standard'), createObject('pricingTier', parameters('apiTier'), 'subPlan', parameters('subPlan')), createObject('pricingTier', parameters('apiTier')))]"
            },
            "resources": [
              {
                "type": "Microsoft.Security/pricings",
                "apiVersion": "2023-01-01",
                "name": "Api",
                "properties": "[variables('pricingProperties')]"
              }
            ],
            "outputs": {}
          }
        }
      }
    }
  }
}
```
