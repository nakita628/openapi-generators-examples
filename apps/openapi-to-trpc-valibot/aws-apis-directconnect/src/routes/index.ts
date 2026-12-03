import { initTRPC } from '@trpc/server'
import { XAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalRouter } from './x-amz-target-overture-service-accept-direct-connect-gateway-association-proposal'
import { XAmzTargetOvertureServiceAllocateConnectionOnInterconnectRouter } from './x-amz-target-overture-service-allocate-connection-on-interconnect'
import { XAmzTargetOvertureServiceAllocateHostedConnectionRouter } from './x-amz-target-overture-service-allocate-hosted-connection'
import { XAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceRouter } from './x-amz-target-overture-service-allocate-private-virtual-interface'
import { XAmzTargetOvertureServiceAllocatePublicVirtualInterfaceRouter } from './x-amz-target-overture-service-allocate-public-virtual-interface'
import { XAmzTargetOvertureServiceAllocateTransitVirtualInterfaceRouter } from './x-amz-target-overture-service-allocate-transit-virtual-interface'
import { XAmzTargetOvertureServiceAssociateConnectionWithLagRouter } from './x-amz-target-overture-service-associate-connection-with-lag'
import { XAmzTargetOvertureServiceAssociateHostedConnectionRouter } from './x-amz-target-overture-service-associate-hosted-connection'
import { XAmzTargetOvertureServiceAssociateMacSecKeyRouter } from './x-amz-target-overture-service-associate-mac-sec-key'
import { XAmzTargetOvertureServiceAssociateVirtualInterfaceRouter } from './x-amz-target-overture-service-associate-virtual-interface'
import { XAmzTargetOvertureServiceConfirmConnectionRouter } from './x-amz-target-overture-service-confirm-connection'
import { XAmzTargetOvertureServiceConfirmCustomerAgreementRouter } from './x-amz-target-overture-service-confirm-customer-agreement'
import { XAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceRouter } from './x-amz-target-overture-service-confirm-private-virtual-interface'
import { XAmzTargetOvertureServiceConfirmPublicVirtualInterfaceRouter } from './x-amz-target-overture-service-confirm-public-virtual-interface'
import { XAmzTargetOvertureServiceConfirmTransitVirtualInterfaceRouter } from './x-amz-target-overture-service-confirm-transit-virtual-interface'
import { XAmzTargetOvertureServiceCreateBGPPeerRouter } from './x-amz-target-overture-service-create-bgp-peer'
import { XAmzTargetOvertureServiceCreateConnectionRouter } from './x-amz-target-overture-service-create-connection'
import { XAmzTargetOvertureServiceCreateDirectConnectGatewayRouter } from './x-amz-target-overture-service-create-direct-connect-gateway'
import { XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationRouter } from './x-amz-target-overture-service-create-direct-connect-gateway-association'
import { XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalRouter } from './x-amz-target-overture-service-create-direct-connect-gateway-association-proposal'
import { XAmzTargetOvertureServiceCreateInterconnectRouter } from './x-amz-target-overture-service-create-interconnect'
import { XAmzTargetOvertureServiceCreateLagRouter } from './x-amz-target-overture-service-create-lag'
import { XAmzTargetOvertureServiceCreatePrivateVirtualInterfaceRouter } from './x-amz-target-overture-service-create-private-virtual-interface'
import { XAmzTargetOvertureServiceCreatePublicVirtualInterfaceRouter } from './x-amz-target-overture-service-create-public-virtual-interface'
import { XAmzTargetOvertureServiceCreateTransitVirtualInterfaceRouter } from './x-amz-target-overture-service-create-transit-virtual-interface'
import { XAmzTargetOvertureServiceDeleteBGPPeerRouter } from './x-amz-target-overture-service-delete-bgp-peer'
import { XAmzTargetOvertureServiceDeleteConnectionRouter } from './x-amz-target-overture-service-delete-connection'
import { XAmzTargetOvertureServiceDeleteDirectConnectGatewayRouter } from './x-amz-target-overture-service-delete-direct-connect-gateway'
import { XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationRouter } from './x-amz-target-overture-service-delete-direct-connect-gateway-association'
import { XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalRouter } from './x-amz-target-overture-service-delete-direct-connect-gateway-association-proposal'
import { XAmzTargetOvertureServiceDeleteInterconnectRouter } from './x-amz-target-overture-service-delete-interconnect'
import { XAmzTargetOvertureServiceDeleteLagRouter } from './x-amz-target-overture-service-delete-lag'
import { XAmzTargetOvertureServiceDeleteVirtualInterfaceRouter } from './x-amz-target-overture-service-delete-virtual-interface'
import { XAmzTargetOvertureServiceDescribeConnectionLoaRouter } from './x-amz-target-overture-service-describe-connection-loa'
import { XAmzTargetOvertureServiceDescribeConnectionsRouter } from './x-amz-target-overture-service-describe-connections'
import { XAmzTargetOvertureServiceDescribeConnectionsOnInterconnectRouter } from './x-amz-target-overture-service-describe-connections-on-interconnect'
import { XAmzTargetOvertureServiceDescribeCustomerMetadataRouter } from './x-amz-target-overture-service-describe-customer-metadata'
import { XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsRouter } from './x-amz-target-overture-service-describe-direct-connect-gateway-association-proposals'
import { XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsRouter } from './x-amz-target-overture-service-describe-direct-connect-gateway-associations'
import { XAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsRouter } from './x-amz-target-overture-service-describe-direct-connect-gateway-attachments'
import { XAmzTargetOvertureServiceDescribeDirectConnectGatewaysRouter } from './x-amz-target-overture-service-describe-direct-connect-gateways'
import { XAmzTargetOvertureServiceDescribeHostedConnectionsRouter } from './x-amz-target-overture-service-describe-hosted-connections'
import { XAmzTargetOvertureServiceDescribeInterconnectLoaRouter } from './x-amz-target-overture-service-describe-interconnect-loa'
import { XAmzTargetOvertureServiceDescribeInterconnectsRouter } from './x-amz-target-overture-service-describe-interconnects'
import { XAmzTargetOvertureServiceDescribeLagsRouter } from './x-amz-target-overture-service-describe-lags'
import { XAmzTargetOvertureServiceDescribeLoaRouter } from './x-amz-target-overture-service-describe-loa'
import { XAmzTargetOvertureServiceDescribeLocationsRouter } from './x-amz-target-overture-service-describe-locations'
import { XAmzTargetOvertureServiceDescribeRouterConfigurationRouter } from './x-amz-target-overture-service-describe-router-configuration'
import { XAmzTargetOvertureServiceDescribeTagsRouter } from './x-amz-target-overture-service-describe-tags'
import { XAmzTargetOvertureServiceDescribeVirtualGatewaysRouter } from './x-amz-target-overture-service-describe-virtual-gateways'
import { XAmzTargetOvertureServiceDescribeVirtualInterfacesRouter } from './x-amz-target-overture-service-describe-virtual-interfaces'
import { XAmzTargetOvertureServiceDisassociateConnectionFromLagRouter } from './x-amz-target-overture-service-disassociate-connection-from-lag'
import { XAmzTargetOvertureServiceDisassociateMacSecKeyRouter } from './x-amz-target-overture-service-disassociate-mac-sec-key'
import { XAmzTargetOvertureServiceListVirtualInterfaceTestHistoryRouter } from './x-amz-target-overture-service-list-virtual-interface-test-history'
import { XAmzTargetOvertureServiceStartBgpFailoverTestRouter } from './x-amz-target-overture-service-start-bgp-failover-test'
import { XAmzTargetOvertureServiceStopBgpFailoverTestRouter } from './x-amz-target-overture-service-stop-bgp-failover-test'
import { XAmzTargetOvertureServiceTagResourceRouter } from './x-amz-target-overture-service-tag-resource'
import { XAmzTargetOvertureServiceUntagResourceRouter } from './x-amz-target-overture-service-untag-resource'
import { XAmzTargetOvertureServiceUpdateConnectionRouter } from './x-amz-target-overture-service-update-connection'
import { XAmzTargetOvertureServiceUpdateDirectConnectGatewayRouter } from './x-amz-target-overture-service-update-direct-connect-gateway'
import { XAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationRouter } from './x-amz-target-overture-service-update-direct-connect-gateway-association'
import { XAmzTargetOvertureServiceUpdateLagRouter } from './x-amz-target-overture-service-update-lag'
import { XAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesRouter } from './x-amz-target-overture-service-update-virtual-interface-attributes'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposal:
    XAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalRouter,
  XAmzTargetOvertureServiceAllocateConnectionOnInterconnect:
    XAmzTargetOvertureServiceAllocateConnectionOnInterconnectRouter,
  XAmzTargetOvertureServiceAllocateHostedConnection:
    XAmzTargetOvertureServiceAllocateHostedConnectionRouter,
  XAmzTargetOvertureServiceAllocatePrivateVirtualInterface:
    XAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceRouter,
  XAmzTargetOvertureServiceAllocatePublicVirtualInterface:
    XAmzTargetOvertureServiceAllocatePublicVirtualInterfaceRouter,
  XAmzTargetOvertureServiceAllocateTransitVirtualInterface:
    XAmzTargetOvertureServiceAllocateTransitVirtualInterfaceRouter,
  XAmzTargetOvertureServiceAssociateConnectionWithLag:
    XAmzTargetOvertureServiceAssociateConnectionWithLagRouter,
  XAmzTargetOvertureServiceAssociateHostedConnection:
    XAmzTargetOvertureServiceAssociateHostedConnectionRouter,
  XAmzTargetOvertureServiceAssociateMacSecKey: XAmzTargetOvertureServiceAssociateMacSecKeyRouter,
  XAmzTargetOvertureServiceAssociateVirtualInterface:
    XAmzTargetOvertureServiceAssociateVirtualInterfaceRouter,
  XAmzTargetOvertureServiceConfirmConnection: XAmzTargetOvertureServiceConfirmConnectionRouter,
  XAmzTargetOvertureServiceConfirmCustomerAgreement:
    XAmzTargetOvertureServiceConfirmCustomerAgreementRouter,
  XAmzTargetOvertureServiceConfirmPrivateVirtualInterface:
    XAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceRouter,
  XAmzTargetOvertureServiceConfirmPublicVirtualInterface:
    XAmzTargetOvertureServiceConfirmPublicVirtualInterfaceRouter,
  XAmzTargetOvertureServiceConfirmTransitVirtualInterface:
    XAmzTargetOvertureServiceConfirmTransitVirtualInterfaceRouter,
  XAmzTargetOvertureServiceCreateBGPPeer: XAmzTargetOvertureServiceCreateBGPPeerRouter,
  XAmzTargetOvertureServiceCreateConnection: XAmzTargetOvertureServiceCreateConnectionRouter,
  XAmzTargetOvertureServiceCreateDirectConnectGateway:
    XAmzTargetOvertureServiceCreateDirectConnectGatewayRouter,
  XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociation:
    XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationRouter,
  XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposal:
    XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalRouter,
  XAmzTargetOvertureServiceCreateInterconnect: XAmzTargetOvertureServiceCreateInterconnectRouter,
  XAmzTargetOvertureServiceCreateLag: XAmzTargetOvertureServiceCreateLagRouter,
  XAmzTargetOvertureServiceCreatePrivateVirtualInterface:
    XAmzTargetOvertureServiceCreatePrivateVirtualInterfaceRouter,
  XAmzTargetOvertureServiceCreatePublicVirtualInterface:
    XAmzTargetOvertureServiceCreatePublicVirtualInterfaceRouter,
  XAmzTargetOvertureServiceCreateTransitVirtualInterface:
    XAmzTargetOvertureServiceCreateTransitVirtualInterfaceRouter,
  XAmzTargetOvertureServiceDeleteBGPPeer: XAmzTargetOvertureServiceDeleteBGPPeerRouter,
  XAmzTargetOvertureServiceDeleteConnection: XAmzTargetOvertureServiceDeleteConnectionRouter,
  XAmzTargetOvertureServiceDeleteDirectConnectGateway:
    XAmzTargetOvertureServiceDeleteDirectConnectGatewayRouter,
  XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociation:
    XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationRouter,
  XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposal:
    XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalRouter,
  XAmzTargetOvertureServiceDeleteInterconnect: XAmzTargetOvertureServiceDeleteInterconnectRouter,
  XAmzTargetOvertureServiceDeleteLag: XAmzTargetOvertureServiceDeleteLagRouter,
  XAmzTargetOvertureServiceDeleteVirtualInterface:
    XAmzTargetOvertureServiceDeleteVirtualInterfaceRouter,
  XAmzTargetOvertureServiceDescribeConnectionLoa:
    XAmzTargetOvertureServiceDescribeConnectionLoaRouter,
  XAmzTargetOvertureServiceDescribeConnections: XAmzTargetOvertureServiceDescribeConnectionsRouter,
  XAmzTargetOvertureServiceDescribeConnectionsOnInterconnect:
    XAmzTargetOvertureServiceDescribeConnectionsOnInterconnectRouter,
  XAmzTargetOvertureServiceDescribeCustomerMetadata:
    XAmzTargetOvertureServiceDescribeCustomerMetadataRouter,
  XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposals:
    XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsRouter,
  XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociations:
    XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsRouter,
  XAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachments:
    XAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsRouter,
  XAmzTargetOvertureServiceDescribeDirectConnectGateways:
    XAmzTargetOvertureServiceDescribeDirectConnectGatewaysRouter,
  XAmzTargetOvertureServiceDescribeHostedConnections:
    XAmzTargetOvertureServiceDescribeHostedConnectionsRouter,
  XAmzTargetOvertureServiceDescribeInterconnectLoa:
    XAmzTargetOvertureServiceDescribeInterconnectLoaRouter,
  XAmzTargetOvertureServiceDescribeInterconnects:
    XAmzTargetOvertureServiceDescribeInterconnectsRouter,
  XAmzTargetOvertureServiceDescribeLags: XAmzTargetOvertureServiceDescribeLagsRouter,
  XAmzTargetOvertureServiceDescribeLoa: XAmzTargetOvertureServiceDescribeLoaRouter,
  XAmzTargetOvertureServiceDescribeLocations: XAmzTargetOvertureServiceDescribeLocationsRouter,
  XAmzTargetOvertureServiceDescribeRouterConfiguration:
    XAmzTargetOvertureServiceDescribeRouterConfigurationRouter,
  XAmzTargetOvertureServiceDescribeTags: XAmzTargetOvertureServiceDescribeTagsRouter,
  XAmzTargetOvertureServiceDescribeVirtualGateways:
    XAmzTargetOvertureServiceDescribeVirtualGatewaysRouter,
  XAmzTargetOvertureServiceDescribeVirtualInterfaces:
    XAmzTargetOvertureServiceDescribeVirtualInterfacesRouter,
  XAmzTargetOvertureServiceDisassociateConnectionFromLag:
    XAmzTargetOvertureServiceDisassociateConnectionFromLagRouter,
  XAmzTargetOvertureServiceDisassociateMacSecKey:
    XAmzTargetOvertureServiceDisassociateMacSecKeyRouter,
  XAmzTargetOvertureServiceListVirtualInterfaceTestHistory:
    XAmzTargetOvertureServiceListVirtualInterfaceTestHistoryRouter,
  XAmzTargetOvertureServiceStartBgpFailoverTest:
    XAmzTargetOvertureServiceStartBgpFailoverTestRouter,
  XAmzTargetOvertureServiceStopBgpFailoverTest: XAmzTargetOvertureServiceStopBgpFailoverTestRouter,
  XAmzTargetOvertureServiceTagResource: XAmzTargetOvertureServiceTagResourceRouter,
  XAmzTargetOvertureServiceUntagResource: XAmzTargetOvertureServiceUntagResourceRouter,
  XAmzTargetOvertureServiceUpdateConnection: XAmzTargetOvertureServiceUpdateConnectionRouter,
  XAmzTargetOvertureServiceUpdateDirectConnectGateway:
    XAmzTargetOvertureServiceUpdateDirectConnectGatewayRouter,
  XAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociation:
    XAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationRouter,
  XAmzTargetOvertureServiceUpdateLag: XAmzTargetOvertureServiceUpdateLagRouter,
  XAmzTargetOvertureServiceUpdateVirtualInterfaceAttributes:
    XAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesRouter,
})
