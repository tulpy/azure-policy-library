# Deny Azure Resource Deletion for specific Azure Resources

This policy initiative denies resource deletion for identified Azure Resources.

| Property | Value |
| :-- | :-- |
| Name | `Deny-Resource-Delete` |
| Type | Policy set definition |
| Category | Governance |
| Version | `1.0.0` |
| Policies | 19 |

## Navigation

- [Parameters](#parameters)
- [Policy definitions](#policy-definitions)

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `environmentTagValue` | `string` | Yes |  |  | The environment tag value. |
| `effect` | `string` | No | `DenyAction` | `DenyAction`, `Disabled` | Enable or disable the execution of the policy |

## Policy definitions

| Reference ID | Policy definition | Built-in | Version | Groups |
| :-- | :-- | :-- | :-- | :-- |
| `automationAccounts` | `Deny-Delete-Automation-Accounts` | No |  |  |
| `azureBastion` | `Deny-Delete-Azure-Bastion` | No |  |  |
| `azureFirewall` | `Deny-Delete-Azure-Firewall` | No |  |  |
| `connections` | `Deny-Delete-Connections` | No |  |  |
| `eventhubNamespace` | `Deny-Delete-EventHub-Namespace` | No |  |  |
| `expressRouteCircuit` | `Deny-Delete-ExpressRoute-Circuits` | No |  |  |
| `expressRouteGateway` | `Deny-Delete-ExpressRoute-Gateways` | No |  |  |
| `keyVault` | `Deny-Delete-Key-Vaults` | No |  |  |
| `loadBalancer` | `Deny-Delete-Load-Balancers` | No |  |  |
| `localNetworkGateway` | `Deny-Delete-Local-Network-Gateways` | No |  |  |
| `networkSecurityGroup` | `Deny-Delete-Network-Security-Groups` | No |  |  |
| `networkWatchers` | `Deny-Delete-Network-Watchers` | No |  |  |
| `publicIpAddresses` | `Deny-Delete-Public-IP-Addresses` | No |  |  |
| `recoveryServicesVault` | `Deny-Delete-Recovery-Services-Vaults` | No |  |  |
| `routeTables` | `Deny-Delete-Route-Tables` | No |  |  |
| `storageAccounts` | `Deny-Delete-Storage-Accounts` | No |  |  |
| `userAssignedIdentity` | `Deny-Delete-User-Assigned-Identity` | No |  |  |
| `virtualNetworkGateway` | `Deny-Delete-Virtual-Network-Gateways` | No |  |  |
| `virtualNetworks` | `Deny-Delete-Virtual-Networks` | No |  |  |

### `automationAccounts`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `azureBastion`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `azureFirewall`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `connections`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `eventhubNamespace`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `expressRouteCircuit`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `expressRouteGateway`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `keyVault`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `loadBalancer`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `localNetworkGateway`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `networkSecurityGroup`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `networkWatchers`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `publicIpAddresses`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `recoveryServicesVault`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `routeTables`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `storageAccounts`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `userAssignedIdentity`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `virtualNetworkGateway`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |

### `virtualNetworks`

| Parameter | Value |
| :-- | :-- |
| `environmentTagValue` | `[parameters('environmentTagValue')]` |
| `effect` | `[parameters('effect')]` |
