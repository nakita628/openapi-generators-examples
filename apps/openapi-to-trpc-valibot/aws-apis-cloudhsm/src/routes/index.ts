import { initTRPC } from '@trpc/server'
import { XAmzTargetCloudHsmFrontendServiceAddTagsToResourceRouter } from './x-amz-target-cloud-hsm-frontend-service-add-tags-to-resource'
import { XAmzTargetCloudHsmFrontendServiceCreateHapgRouter } from './x-amz-target-cloud-hsm-frontend-service-create-hapg'
import { XAmzTargetCloudHsmFrontendServiceCreateHsmRouter } from './x-amz-target-cloud-hsm-frontend-service-create-hsm'
import { XAmzTargetCloudHsmFrontendServiceCreateLunaClientRouter } from './x-amz-target-cloud-hsm-frontend-service-create-luna-client'
import { XAmzTargetCloudHsmFrontendServiceDeleteHapgRouter } from './x-amz-target-cloud-hsm-frontend-service-delete-hapg'
import { XAmzTargetCloudHsmFrontendServiceDeleteHsmRouter } from './x-amz-target-cloud-hsm-frontend-service-delete-hsm'
import { XAmzTargetCloudHsmFrontendServiceDeleteLunaClientRouter } from './x-amz-target-cloud-hsm-frontend-service-delete-luna-client'
import { XAmzTargetCloudHsmFrontendServiceDescribeHapgRouter } from './x-amz-target-cloud-hsm-frontend-service-describe-hapg'
import { XAmzTargetCloudHsmFrontendServiceDescribeHsmRouter } from './x-amz-target-cloud-hsm-frontend-service-describe-hsm'
import { XAmzTargetCloudHsmFrontendServiceDescribeLunaClientRouter } from './x-amz-target-cloud-hsm-frontend-service-describe-luna-client'
import { XAmzTargetCloudHsmFrontendServiceGetConfigRouter } from './x-amz-target-cloud-hsm-frontend-service-get-config'
import { XAmzTargetCloudHsmFrontendServiceListAvailableZonesRouter } from './x-amz-target-cloud-hsm-frontend-service-list-available-zones'
import { XAmzTargetCloudHsmFrontendServiceListHapgsRouter } from './x-amz-target-cloud-hsm-frontend-service-list-hapgs'
import { XAmzTargetCloudHsmFrontendServiceListHsmsRouter } from './x-amz-target-cloud-hsm-frontend-service-list-hsms'
import { XAmzTargetCloudHsmFrontendServiceListLunaClientsRouter } from './x-amz-target-cloud-hsm-frontend-service-list-luna-clients'
import { XAmzTargetCloudHsmFrontendServiceListTagsForResourceRouter } from './x-amz-target-cloud-hsm-frontend-service-list-tags-for-resource'
import { XAmzTargetCloudHsmFrontendServiceModifyHapgRouter } from './x-amz-target-cloud-hsm-frontend-service-modify-hapg'
import { XAmzTargetCloudHsmFrontendServiceModifyHsmRouter } from './x-amz-target-cloud-hsm-frontend-service-modify-hsm'
import { XAmzTargetCloudHsmFrontendServiceModifyLunaClientRouter } from './x-amz-target-cloud-hsm-frontend-service-modify-luna-client'
import { XAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceRouter } from './x-amz-target-cloud-hsm-frontend-service-remove-tags-from-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCloudHsmFrontendServiceAddTagsToResource:
    XAmzTargetCloudHsmFrontendServiceAddTagsToResourceRouter,
  XAmzTargetCloudHsmFrontendServiceCreateHapg: XAmzTargetCloudHsmFrontendServiceCreateHapgRouter,
  XAmzTargetCloudHsmFrontendServiceCreateHsm: XAmzTargetCloudHsmFrontendServiceCreateHsmRouter,
  XAmzTargetCloudHsmFrontendServiceCreateLunaClient:
    XAmzTargetCloudHsmFrontendServiceCreateLunaClientRouter,
  XAmzTargetCloudHsmFrontendServiceDeleteHapg: XAmzTargetCloudHsmFrontendServiceDeleteHapgRouter,
  XAmzTargetCloudHsmFrontendServiceDeleteHsm: XAmzTargetCloudHsmFrontendServiceDeleteHsmRouter,
  XAmzTargetCloudHsmFrontendServiceDeleteLunaClient:
    XAmzTargetCloudHsmFrontendServiceDeleteLunaClientRouter,
  XAmzTargetCloudHsmFrontendServiceDescribeHapg:
    XAmzTargetCloudHsmFrontendServiceDescribeHapgRouter,
  XAmzTargetCloudHsmFrontendServiceDescribeHsm: XAmzTargetCloudHsmFrontendServiceDescribeHsmRouter,
  XAmzTargetCloudHsmFrontendServiceDescribeLunaClient:
    XAmzTargetCloudHsmFrontendServiceDescribeLunaClientRouter,
  XAmzTargetCloudHsmFrontendServiceGetConfig: XAmzTargetCloudHsmFrontendServiceGetConfigRouter,
  XAmzTargetCloudHsmFrontendServiceListAvailableZones:
    XAmzTargetCloudHsmFrontendServiceListAvailableZonesRouter,
  XAmzTargetCloudHsmFrontendServiceListHapgs: XAmzTargetCloudHsmFrontendServiceListHapgsRouter,
  XAmzTargetCloudHsmFrontendServiceListHsms: XAmzTargetCloudHsmFrontendServiceListHsmsRouter,
  XAmzTargetCloudHsmFrontendServiceListLunaClients:
    XAmzTargetCloudHsmFrontendServiceListLunaClientsRouter,
  XAmzTargetCloudHsmFrontendServiceListTagsForResource:
    XAmzTargetCloudHsmFrontendServiceListTagsForResourceRouter,
  XAmzTargetCloudHsmFrontendServiceModifyHapg: XAmzTargetCloudHsmFrontendServiceModifyHapgRouter,
  XAmzTargetCloudHsmFrontendServiceModifyHsm: XAmzTargetCloudHsmFrontendServiceModifyHsmRouter,
  XAmzTargetCloudHsmFrontendServiceModifyLunaClient:
    XAmzTargetCloudHsmFrontendServiceModifyLunaClientRouter,
  XAmzTargetCloudHsmFrontendServiceRemoveTagsFromResource:
    XAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceRouter,
})
