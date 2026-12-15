# Enforce Azure Naming Standards

This policy initiative is a group of policies that enforce naming of key Azure Resources.

| Property | Value |
| :-- | :-- |
| Name | `Enforce-Naming-Standards` |
| Type | Policy set definition |
| Category | Governance |
| Version | `1.1.0` |
| Policies | 16 |

## Navigation

- [Parameters](#parameters)
- [Policy definitions](#policy-definitions)

## Parameters

| Name | Type | Required | Default | Allowed values | Description |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `AppGwyNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Application Gateways. |
| `AutomationNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Automation Accounts. |
| `BastionNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Bastion Hosts. |
| `ExpressRouteCircuitNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Express Route Circuits. |
| `KeyVaultNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Key Vaults. |
| `InternalLoadBalancerNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Internal Load Balancers. |
| `ExternalLoadBalancerNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure External Load Balancers. |
| `LocalNetworkGatewayNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Local Network Gateways. |
| `LogAnalyticsWorkspaceNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Log Analytics Workspaces. |
| `ManagementGroupNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Management Groups. |
| `NetworkSecurityGroupNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Network Security Groups. |
| `PublicIpNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Public IP Addresses. |
| `RouteTableNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Route Tables. |
| `StorageAccountNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Storage Accounts. |
| `SubscriptionNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Subscriptions. |
| `VirtualNetworkGwyNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Virtual Network Gateways. |
| `VirtualNetworkNamingPrefix` | `String` | Yes |  |  | The naming prefix for Azure Virtual Networks. |
| `effect` | `String` | No | `Deny` | `audit`, `Deny`, `disabled` | The effect applied by every naming policy in this initiative. |

## Policy definitions

| Reference ID | Policy definition | Built-in | Version | Groups |
| :-- | :-- | :-- | :-- | :-- |
| `EnforceNamingAppGwy` | `Enforce-Naming-Application-Gateways` | No |  |  |
| `EnforceNamingAutomation` | `Enforce-Naming-Automation-Accounts` | No |  |  |
| `EnforceNamingBastion` | `Enforce-Naming-Azure-Bastion` | No |  |  |
| `EnforceNamingExpressRouteCircuit` | `Enforce-Naming-ExpressRoute-Circuits` | No |  |  |
| `EnforceNamingKeyVault` | `Enforce-Naming-Key-Vaults` | No |  |  |
| `EnforceNamingLoadBalancers` | `Enforce-Naming-Load-Balancers` | No |  |  |
| `EnforceNamingLocalNetworkGateway` | `Enforce-Naming-Local-Network-Gateways` | No |  |  |
| `EnforceNamingLogAnalyticsWorkspaces` | `Enforce-Naming-Log-Analytics-Workspaces` | No |  |  |
| `EnforceNamingManagementGroups` | `Enforce-Naming-Management-Groups` | No |  |  |
| `EnforceNamingNetworkSecurityGroup` | `Enforce-Naming-Network-Security-Groups` | No |  |  |
| `EnforceNamingPublicIP` | `Enforce-Naming-Public-IP-Addresses` | No |  |  |
| `EnforceNamingRouteTables` | `Enforce-Naming-Route-Tables` | No |  |  |
| `EnforceNamingStorageAccounts` | `Enforce-Naming-Storage-Accounts` | No |  |  |
| `EnforceNamingSubscription` | `Enforce-Naming-Azure-Subscriptions` | No |  |  |
| `EnforceNamingVirtualNetworkGateways` | `Enforce-Naming-Virtual-Network-Gateways` | No |  |  |
| `EnforceNamingVirtualNetworks` | `Enforce-Naming-Virtual-Networks` | No |  |  |

### `EnforceNamingAppGwy`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('AppGwyNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingAutomation`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('AutomationNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingBastion`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('BastionNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingExpressRouteCircuit`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('ExpressRouteCircuitNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingKeyVault`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('KeyVaultNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingLoadBalancers`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('InternalLoadBalancerNamingPrefix')]` |
| `namingPrefix1` | `[parameters('ExternalLoadBalancerNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingLocalNetworkGateway`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('LocalNetworkGatewayNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingLogAnalyticsWorkspaces`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('LogAnalyticsWorkspaceNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingManagementGroups`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('ManagementGroupNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingNetworkSecurityGroup`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('NetworkSecurityGroupNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingPublicIP`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('PublicIpNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingRouteTables`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('RouteTableNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingStorageAccounts`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('StorageAccountNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingSubscription`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('SubscriptionNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingVirtualNetworkGateways`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('VirtualNetworkGwyNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |

### `EnforceNamingVirtualNetworks`

| Parameter | Value |
| :-- | :-- |
| `namingPrefix` | `[parameters('VirtualNetworkNamingPrefix')]` |
| `effect` | `[parameters('effect')]` |
