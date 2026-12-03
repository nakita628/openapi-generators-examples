import { initTRPC } from '@trpc/server'
import { XAmzTargetIoTSecuredTunnelingCloseTunnelRouter } from './x-amz-target-io-t-secured-tunneling-close-tunnel'
import { XAmzTargetIoTSecuredTunnelingDescribeTunnelRouter } from './x-amz-target-io-t-secured-tunneling-describe-tunnel'
import { XAmzTargetIoTSecuredTunnelingListTagsForResourceRouter } from './x-amz-target-io-t-secured-tunneling-list-tags-for-resource'
import { XAmzTargetIoTSecuredTunnelingListTunnelsRouter } from './x-amz-target-io-t-secured-tunneling-list-tunnels'
import { XAmzTargetIoTSecuredTunnelingOpenTunnelRouter } from './x-amz-target-io-t-secured-tunneling-open-tunnel'
import { XAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenRouter } from './x-amz-target-io-t-secured-tunneling-rotate-tunnel-access-token'
import { XAmzTargetIoTSecuredTunnelingTagResourceRouter } from './x-amz-target-io-t-secured-tunneling-tag-resource'
import { XAmzTargetIoTSecuredTunnelingUntagResourceRouter } from './x-amz-target-io-t-secured-tunneling-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetIoTSecuredTunnelingCloseTunnel: XAmzTargetIoTSecuredTunnelingCloseTunnelRouter,
  XAmzTargetIoTSecuredTunnelingDescribeTunnel: XAmzTargetIoTSecuredTunnelingDescribeTunnelRouter,
  XAmzTargetIoTSecuredTunnelingListTagsForResource:
    XAmzTargetIoTSecuredTunnelingListTagsForResourceRouter,
  XAmzTargetIoTSecuredTunnelingListTunnels: XAmzTargetIoTSecuredTunnelingListTunnelsRouter,
  XAmzTargetIoTSecuredTunnelingOpenTunnel: XAmzTargetIoTSecuredTunnelingOpenTunnelRouter,
  XAmzTargetIoTSecuredTunnelingRotateTunnelAccessToken:
    XAmzTargetIoTSecuredTunnelingRotateTunnelAccessTokenRouter,
  XAmzTargetIoTSecuredTunnelingTagResource: XAmzTargetIoTSecuredTunnelingTagResourceRouter,
  XAmzTargetIoTSecuredTunnelingUntagResource: XAmzTargetIoTSecuredTunnelingUntagResourceRouter,
})
