# Deploy Azure Update Manager Baseline

Deploy Azure Update Manager Baseline.

| Property | Value |
| :-- | :-- |
| Name | `Deploy-Azure-Update-Manager` |
| Type | Policy set definition |
| Category | Azure Update Manager |
| Version | `1.0.0` |
| Policies | 2 |

## Navigation

- [Parameters](#parameters)
- [Policy definitions](#policy-definitions)

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `assessmentMode` | `String` | No | `AutomaticByPlatform` | `ImageDefault`, `AutomaticByPlatform` | Assessment mode for the machines. |
| `tagOperator` | `String` | No | `Any` | `All`, `Any` | Matching condition for resource tags |
| `tagValues` | `Object` | No | `{}` |  | The list of tags that need to matched for getting target machines. |
| `locations` | `Array` | No | `[]` |  | The list of locations from which machines need to be targeted. |
| `osType` | `String` | No | `Windows` | `Windows`, `Linux` | OS type for the machines. |

### `locations`

- Strong type: `location`

## Policy definitions

| Reference ID | Policy definition | Built-in | Version | Groups |
| :-- | :-- | :-- | :-- | :-- |
| `updateManagerArcVM` | `bfea026e-043f-4ff4-9d1b-bf301ca7ff46` | Yes |  |  |
| `updateManagerAzureVM` | `59efceea-0c96-497e-a4a1-4eb2290dac15` | Yes |  |  |

### `updateManagerArcVM`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/bfea026e-043f-4ff4-9d1b-bf301ca7ff46`

| Parameter | Value |
| :-- | :-- |
| `assessmentMode` | `[parameters('assessmentMode')]` |
| `tagOperator` | `[parameters('tagOperator')]` |
| `tagValues` | `[parameters('tagValues')]` |
| `locations` | `[parameters('locations')]` |
| `osType` | `[parameters('osType')]` |

### `updateManagerAzureVM`

- Policy definition ID: `/providers/Microsoft.Authorization/policyDefinitions/59efceea-0c96-497e-a4a1-4eb2290dac15`

| Parameter | Value |
| :-- | :-- |
| `assessmentMode` | `[parameters('assessmentMode')]` |
| `tagOperator` | `[parameters('tagOperator')]` |
| `tagValues` | `[parameters('tagValues')]` |
| `locations` | `[parameters('locations')]` |
| `osType` | `[parameters('osType')]` |
