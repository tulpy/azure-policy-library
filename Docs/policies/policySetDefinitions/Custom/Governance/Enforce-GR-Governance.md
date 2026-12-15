# Enforce recommended guardrails for Azure Governance

Azure Governance Baseline for Tagging, Hybrid Use Benefits and other governance constructs.

| Property | Value |
| :-- | :-- |
| Name | `Enforce-GR-Governance` |
| Type | Policy set definition |
| Category | Governance |
| Version | `1.0.0` |
| Policies | 16 |

## Navigation

- [Parameters](#parameters)
- [Policy definitions](#policy-definitions)

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `environmentTag` | `String` | Yes |  |  | The environment Tag. |
| `applicationNameTag` | `String` | Yes |  |  | The AppSydId Tag. |
| `contactEmailTag` | `String` | Yes |  |  | The contactEmail Tag. |
| `purchaseOrderTag` | `String` | Yes |  |  | The purchaseOrder Tag. |
| `criticalityTag` | `String` | Yes |  |  | The criticality Tag. |
| `dataClassificationTag` | `String` | Yes |  |  | The dataClassification Tag. |
| `ownerTag` | `String` | Yes |  |  | The owner Tag. |

## Policy definitions

| Reference ID | Policy definition | Built-in | Version | Groups |
| :-- | :-- | :-- | :-- | :-- |
| `addAppNameTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `addClassificationTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `addContactEmailTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `addCostTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `addCriticalityTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `addEnvTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `addOwnerTag` | `726aca4c-86e9-4b04-b0c5-073027359532` | Yes |  |  |
| `appendAzureHub` | `Append-AzureHub` | No |  |  |
| `appendCreatedDate` | `Append-CreatedDate-Tag` | No |  |  |
| `inheritAppNameTag` | `9ea02ca2-71db-412d-8b00-7c7ca9fcd32d` | Yes |  |  |
| `inheritClassificationTag` | `9ea02ca2-71db-412d-8b00-7c7ca9fcd32d` | Yes |  |  |
| `inheritContactEmailTag` | `9ea02ca2-71db-412d-8b00-7c7ca9fcd32d` | Yes |  |  |
| `inheritCostTag` | `9ea02ca2-71db-412d-8b00-7c7ca9fcd32d` | Yes |  |  |
| `inheritCriticalityTag` | `9ea02ca2-71db-412d-8b00-7c7ca9fcd32d` | Yes |  |  |
| `inheritEnvTag` | `40df99da-1232-49b1-a39a-6da8d878f469` | Yes |  |  |
| `inheritOwnerTag` | `9ea02ca2-71db-412d-8b00-7c7ca9fcd32d` | Yes |  |  |

### `addAppNameTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('applicationNameTag')]` |
| `tagValue` | `""` |

### `addClassificationTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('dataClassificationTag')]` |
| `tagValue` | `""` |

### `addContactEmailTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('contactEmailTag')]` |
| `tagValue` | `""` |

### `addCostTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('purchaseOrderTag')]` |
| `tagValue` | `""` |

### `addCriticalityTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('criticalityTag')]` |
| `tagValue` | `""` |

### `addEnvTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('environmentTag')]` |
| `tagValue` | `""` |

### `addOwnerTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/726aca4c-86e9-4b04-b0c5-073027359532`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('ownerTag')]` |
| `tagValue` | `""` |

### `inheritAppNameTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/9ea02ca2-71db-412d-8b00-7c7ca9fcd32d`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('applicationNameTag')]` |

### `inheritClassificationTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/9ea02ca2-71db-412d-8b00-7c7ca9fcd32d`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('dataClassificationTag')]` |

### `inheritContactEmailTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/9ea02ca2-71db-412d-8b00-7c7ca9fcd32d`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('contactEmailTag')]` |

### `inheritCostTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/9ea02ca2-71db-412d-8b00-7c7ca9fcd32d`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('purchaseOrderTag')]` |

### `inheritCriticalityTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/9ea02ca2-71db-412d-8b00-7c7ca9fcd32d`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('criticalityTag')]` |

### `inheritEnvTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/40df99da-1232-49b1-a39a-6da8d878f469`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('environmentTag')]` |

### `inheritOwnerTag`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/9ea02ca2-71db-412d-8b00-7c7ca9fcd32d`

| Parameter | Value |
| :-- | :-- |
| `tagName` | `[parameters('ownerTag')]` |
