import { initTRPC } from '@trpc/server'
import { XAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsRouter } from './x-amz-target-global-accelerator-v20180706-add-custom-routing-endpoints'
import { XAmzTargetGlobalAcceleratorV20180706AddEndpointsRouter } from './x-amz-target-global-accelerator-v20180706-add-endpoints'
import { XAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrRouter } from './x-amz-target-global-accelerator-v20180706-advertise-byoip-cidr'
import { XAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficRouter } from './x-amz-target-global-accelerator-v20180706-allow-custom-routing-traffic'
import { XAmzTargetGlobalAcceleratorV20180706CreateAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-create-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-create-custom-routing-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-create-custom-routing-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerRouter } from './x-amz-target-global-accelerator-v20180706-create-custom-routing-listener'
import { XAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-create-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706CreateListenerRouter } from './x-amz-target-global-accelerator-v20180706-create-listener'
import { XAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-delete-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-delete-custom-routing-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-delete-custom-routing-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerRouter } from './x-amz-target-global-accelerator-v20180706-delete-custom-routing-listener'
import { XAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-delete-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706DeleteListenerRouter } from './x-amz-target-global-accelerator-v20180706-delete-listener'
import { XAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficRouter } from './x-amz-target-global-accelerator-v20180706-deny-custom-routing-traffic'
import { XAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrRouter } from './x-amz-target-global-accelerator-v20180706-deprovision-byoip-cidr'
import { XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-describe-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesRouter } from './x-amz-target-global-accelerator-v20180706-describe-accelerator-attributes'
import { XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-describe-custom-routing-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesRouter } from './x-amz-target-global-accelerator-v20180706-describe-custom-routing-accelerator-attributes'
import { XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-describe-custom-routing-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerRouter } from './x-amz-target-global-accelerator-v20180706-describe-custom-routing-listener'
import { XAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-describe-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706DescribeListenerRouter } from './x-amz-target-global-accelerator-v20180706-describe-listener'
import { XAmzTargetGlobalAcceleratorV20180706ListAcceleratorsRouter } from './x-amz-target-global-accelerator-v20180706-list-accelerators'
import { XAmzTargetGlobalAcceleratorV20180706ListByoipCidrsRouter } from './x-amz-target-global-accelerator-v20180706-list-byoip-cidrs'
import { XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsRouter } from './x-amz-target-global-accelerator-v20180706-list-custom-routing-accelerators'
import { XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsRouter } from './x-amz-target-global-accelerator-v20180706-list-custom-routing-endpoint-groups'
import { XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersRouter } from './x-amz-target-global-accelerator-v20180706-list-custom-routing-listeners'
import { XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsRouter } from './x-amz-target-global-accelerator-v20180706-list-custom-routing-port-mappings'
import { XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationRouter } from './x-amz-target-global-accelerator-v20180706-list-custom-routing-port-mappings-by-destination'
import { XAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsRouter } from './x-amz-target-global-accelerator-v20180706-list-endpoint-groups'
import { XAmzTargetGlobalAcceleratorV20180706ListListenersRouter } from './x-amz-target-global-accelerator-v20180706-list-listeners'
import { XAmzTargetGlobalAcceleratorV20180706ListTagsForResourceRouter } from './x-amz-target-global-accelerator-v20180706-list-tags-for-resource'
import { XAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrRouter } from './x-amz-target-global-accelerator-v20180706-provision-byoip-cidr'
import { XAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsRouter } from './x-amz-target-global-accelerator-v20180706-remove-custom-routing-endpoints'
import { XAmzTargetGlobalAcceleratorV20180706RemoveEndpointsRouter } from './x-amz-target-global-accelerator-v20180706-remove-endpoints'
import { XAmzTargetGlobalAcceleratorV20180706TagResourceRouter } from './x-amz-target-global-accelerator-v20180706-tag-resource'
import { XAmzTargetGlobalAcceleratorV20180706UntagResourceRouter } from './x-amz-target-global-accelerator-v20180706-untag-resource'
import { XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-update-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesRouter } from './x-amz-target-global-accelerator-v20180706-update-accelerator-attributes'
import { XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorRouter } from './x-amz-target-global-accelerator-v20180706-update-custom-routing-accelerator'
import { XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesRouter } from './x-amz-target-global-accelerator-v20180706-update-custom-routing-accelerator-attributes'
import { XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerRouter } from './x-amz-target-global-accelerator-v20180706-update-custom-routing-listener'
import { XAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupRouter } from './x-amz-target-global-accelerator-v20180706-update-endpoint-group'
import { XAmzTargetGlobalAcceleratorV20180706UpdateListenerRouter } from './x-amz-target-global-accelerator-v20180706-update-listener'
import { XAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrRouter } from './x-amz-target-global-accelerator-v20180706-withdraw-byoip-cidr'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpoints:
    XAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsRouter,
  XAmzTargetGlobalAcceleratorV20180706AddEndpoints:
    XAmzTargetGlobalAcceleratorV20180706AddEndpointsRouter,
  XAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidr:
    XAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrRouter,
  XAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic:
    XAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficRouter,
  XAmzTargetGlobalAcceleratorV20180706CreateAccelerator:
    XAmzTargetGlobalAcceleratorV20180706CreateAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAccelerator:
    XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListener:
    XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706CreateEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706CreateListener:
    XAmzTargetGlobalAcceleratorV20180706CreateListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706DeleteAccelerator:
    XAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAccelerator:
    XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListener:
    XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706DeleteListener:
    XAmzTargetGlobalAcceleratorV20180706DeleteListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTraffic:
    XAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficRouter,
  XAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidr:
    XAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeAccelerator:
    XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributes:
    XAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAccelerator:
    XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributes:
    XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListener:
    XAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706DescribeListener:
    XAmzTargetGlobalAcceleratorV20180706DescribeListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706ListAccelerators:
    XAmzTargetGlobalAcceleratorV20180706ListAcceleratorsRouter,
  XAmzTargetGlobalAcceleratorV20180706ListByoipCidrs:
    XAmzTargetGlobalAcceleratorV20180706ListByoipCidrsRouter,
  XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators:
    XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsRouter,
  XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroups:
    XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsRouter,
  XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners:
    XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersRouter,
  XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings:
    XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsRouter,
  XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination:
    XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationRouter,
  XAmzTargetGlobalAcceleratorV20180706ListEndpointGroups:
    XAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsRouter,
  XAmzTargetGlobalAcceleratorV20180706ListListeners:
    XAmzTargetGlobalAcceleratorV20180706ListListenersRouter,
  XAmzTargetGlobalAcceleratorV20180706ListTagsForResource:
    XAmzTargetGlobalAcceleratorV20180706ListTagsForResourceRouter,
  XAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidr:
    XAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrRouter,
  XAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpoints:
    XAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsRouter,
  XAmzTargetGlobalAcceleratorV20180706RemoveEndpoints:
    XAmzTargetGlobalAcceleratorV20180706RemoveEndpointsRouter,
  XAmzTargetGlobalAcceleratorV20180706TagResource:
    XAmzTargetGlobalAcceleratorV20180706TagResourceRouter,
  XAmzTargetGlobalAcceleratorV20180706UntagResource:
    XAmzTargetGlobalAcceleratorV20180706UntagResourceRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateAccelerator:
    XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributes:
    XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAccelerator:
    XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributes:
    XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListener:
    XAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroup:
    XAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupRouter,
  XAmzTargetGlobalAcceleratorV20180706UpdateListener:
    XAmzTargetGlobalAcceleratorV20180706UpdateListenerRouter,
  XAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidr:
    XAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrRouter,
})
