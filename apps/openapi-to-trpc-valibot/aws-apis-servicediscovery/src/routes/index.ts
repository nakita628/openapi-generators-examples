import { initTRPC } from '@trpc/server'
import { XAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-create-http-namespace'
import { XAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-create-private-dns-namespace'
import { XAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-create-public-dns-namespace'
import { XAmzTargetRoute53AutoNamingV20170314CreateServiceRouter } from './x-amz-target-route53-auto-naming-v20170314-create-service'
import { XAmzTargetRoute53AutoNamingV20170314DeleteNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-delete-namespace'
import { XAmzTargetRoute53AutoNamingV20170314DeleteServiceRouter } from './x-amz-target-route53-auto-naming-v20170314-delete-service'
import { XAmzTargetRoute53AutoNamingV20170314DeregisterInstanceRouter } from './x-amz-target-route53-auto-naming-v20170314-deregister-instance'
import { XAmzTargetRoute53AutoNamingV20170314DiscoverInstancesRouter } from './x-amz-target-route53-auto-naming-v20170314-discover-instances'
import { XAmzTargetRoute53AutoNamingV20170314GetInstanceRouter } from './x-amz-target-route53-auto-naming-v20170314-get-instance'
import { XAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusRouter } from './x-amz-target-route53-auto-naming-v20170314-get-instances-health-status'
import { XAmzTargetRoute53AutoNamingV20170314GetNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-get-namespace'
import { XAmzTargetRoute53AutoNamingV20170314GetOperationRouter } from './x-amz-target-route53-auto-naming-v20170314-get-operation'
import { XAmzTargetRoute53AutoNamingV20170314GetServiceRouter } from './x-amz-target-route53-auto-naming-v20170314-get-service'
import { XAmzTargetRoute53AutoNamingV20170314ListInstancesRouter } from './x-amz-target-route53-auto-naming-v20170314-list-instances'
import { XAmzTargetRoute53AutoNamingV20170314ListNamespacesRouter } from './x-amz-target-route53-auto-naming-v20170314-list-namespaces'
import { XAmzTargetRoute53AutoNamingV20170314ListOperationsRouter } from './x-amz-target-route53-auto-naming-v20170314-list-operations'
import { XAmzTargetRoute53AutoNamingV20170314ListServicesRouter } from './x-amz-target-route53-auto-naming-v20170314-list-services'
import { XAmzTargetRoute53AutoNamingV20170314ListTagsForResourceRouter } from './x-amz-target-route53-auto-naming-v20170314-list-tags-for-resource'
import { XAmzTargetRoute53AutoNamingV20170314RegisterInstanceRouter } from './x-amz-target-route53-auto-naming-v20170314-register-instance'
import { XAmzTargetRoute53AutoNamingV20170314TagResourceRouter } from './x-amz-target-route53-auto-naming-v20170314-tag-resource'
import { XAmzTargetRoute53AutoNamingV20170314UntagResourceRouter } from './x-amz-target-route53-auto-naming-v20170314-untag-resource'
import { XAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-update-http-namespace'
import { XAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusRouter } from './x-amz-target-route53-auto-naming-v20170314-update-instance-custom-health-status'
import { XAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-update-private-dns-namespace'
import { XAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceRouter } from './x-amz-target-route53-auto-naming-v20170314-update-public-dns-namespace'
import { XAmzTargetRoute53AutoNamingV20170314UpdateServiceRouter } from './x-amz-target-route53-auto-naming-v20170314-update-service'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace:
    XAmzTargetRoute53AutoNamingV20170314CreateHttpNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespace:
    XAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespace:
    XAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314CreateService:
    XAmzTargetRoute53AutoNamingV20170314CreateServiceRouter,
  XAmzTargetRoute53AutoNamingV20170314DeleteNamespace:
    XAmzTargetRoute53AutoNamingV20170314DeleteNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314DeleteService:
    XAmzTargetRoute53AutoNamingV20170314DeleteServiceRouter,
  XAmzTargetRoute53AutoNamingV20170314DeregisterInstance:
    XAmzTargetRoute53AutoNamingV20170314DeregisterInstanceRouter,
  XAmzTargetRoute53AutoNamingV20170314DiscoverInstances:
    XAmzTargetRoute53AutoNamingV20170314DiscoverInstancesRouter,
  XAmzTargetRoute53AutoNamingV20170314GetInstance:
    XAmzTargetRoute53AutoNamingV20170314GetInstanceRouter,
  XAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatus:
    XAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusRouter,
  XAmzTargetRoute53AutoNamingV20170314GetNamespace:
    XAmzTargetRoute53AutoNamingV20170314GetNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314GetOperation:
    XAmzTargetRoute53AutoNamingV20170314GetOperationRouter,
  XAmzTargetRoute53AutoNamingV20170314GetService:
    XAmzTargetRoute53AutoNamingV20170314GetServiceRouter,
  XAmzTargetRoute53AutoNamingV20170314ListInstances:
    XAmzTargetRoute53AutoNamingV20170314ListInstancesRouter,
  XAmzTargetRoute53AutoNamingV20170314ListNamespaces:
    XAmzTargetRoute53AutoNamingV20170314ListNamespacesRouter,
  XAmzTargetRoute53AutoNamingV20170314ListOperations:
    XAmzTargetRoute53AutoNamingV20170314ListOperationsRouter,
  XAmzTargetRoute53AutoNamingV20170314ListServices:
    XAmzTargetRoute53AutoNamingV20170314ListServicesRouter,
  XAmzTargetRoute53AutoNamingV20170314ListTagsForResource:
    XAmzTargetRoute53AutoNamingV20170314ListTagsForResourceRouter,
  XAmzTargetRoute53AutoNamingV20170314RegisterInstance:
    XAmzTargetRoute53AutoNamingV20170314RegisterInstanceRouter,
  XAmzTargetRoute53AutoNamingV20170314TagResource:
    XAmzTargetRoute53AutoNamingV20170314TagResourceRouter,
  XAmzTargetRoute53AutoNamingV20170314UntagResource:
    XAmzTargetRoute53AutoNamingV20170314UntagResourceRouter,
  XAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace:
    XAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus:
    XAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusRouter,
  XAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace:
    XAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace:
    XAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceRouter,
  XAmzTargetRoute53AutoNamingV20170314UpdateService:
    XAmzTargetRoute53AutoNamingV20170314UpdateServiceRouter,
})
