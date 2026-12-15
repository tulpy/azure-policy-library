# Append Azure Hybrid Use Benefits to Windows Server

Append Azure Hybrid Use Benefits licensing to all Windows VMs

| Property | Value |
| :-- | :-- |
| Name | `Append-AzureHub` |
| Type | Policy definition |
| Mode | `All` |
| Category | Cost Management |
| Version | `1.0.0` |

## Navigation

- [Effect](#effect)
- [Resource types](#resource-types)
- [Parameters](#parameters)
- [Field aliases](#field-aliases)
- [Policy rule](#policy-rule)

## Effect

The effect is set by the `effect` parameter.

- Default: `audit`
- Allowed: `audit`, `append`, `disabled`

## Resource types

| Resource type |
| :-- |
| `Microsoft.Compute/virtualMachines` |
| `Microsoft.Compute/VirtualMachineScaleSets` |

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `effect` | `string` | No | `audit` | `audit`, `append`, `disabled` | Set the execution effect of the policy |

## Field aliases

- `Microsoft.Compute/imageOffer`
- `Microsoft.Compute/imagePublisher`
- `Microsoft.Compute/imageSKU`
- `Microsoft.Compute/licenseType`

## Policy rule

```json
{
  "if": {
    "allOf": [
      {
        "field": "type",
        "in": [
          "Microsoft.Compute/virtualMachines",
          "Microsoft.Compute/VirtualMachineScaleSets"
        ]
      },
      {
        "field": "Microsoft.Compute/imagePublisher",
        "equals": "MicrosoftWindowsServer"
      },
      {
        "field": "Microsoft.Compute/imageOffer",
        "equals": "WindowsServer"
      },
      {
        "field": "Microsoft.Compute/imageSKU",
        "in": [
          "2008-R2-SP1",
          "2008-R2-SP1-smalldisk",
          "2012-Datacenter",
          "2012-Datacenter-smalldisk",
          "2012-R2-Datacenter",
          "2012-R2-Datacenter-smalldisk",
          "2016-Datacenter",
          "2016-Datacenter-Server-Core",
          "2016-Datacenter-Server-Core-smalldisk",
          "2016-Datacenter-smalldisk",
          "2016-Datacenter-with-Containers",
          "2016-Datacenter-with-RDSH",
          "2019-Datacenter",
          "2022-datacenter-g2",
          "2022-datacenter-smalldisk",
          "2022-datacenter-smalldisk-g2",
          "2022-datacenter-azure-edition-hotpatch",
          "2022-datacenter-azure-edition",
          "2022-datacenter-azure-edition-core",
          "2022-datacenter-azure-edition-core-smalldisk",
          "2022-datacenter-azure-edition-smalldisk"
        ]
      },
      {
        "field": "Microsoft.Compute/licenseType",
        "notEquals": "Windows_Server"
      }
    ]
  },
  "then": {
    "effect": "[parameters('effect')]",
    "details": [
      {
        "field": "Microsoft.Compute/licenseType",
        "value": "Windows_Server"
      }
    ]
  }
}
```
