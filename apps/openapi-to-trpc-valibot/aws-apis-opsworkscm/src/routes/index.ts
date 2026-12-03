import { initTRPC } from '@trpc/server'
import { XAmzTargetOpsWorksCMV20161101AssociateNodeRouter } from './x-amz-target-ops-works-cmv20161101-associate-node'
import { XAmzTargetOpsWorksCMV20161101CreateBackupRouter } from './x-amz-target-ops-works-cmv20161101-create-backup'
import { XAmzTargetOpsWorksCMV20161101CreateServerRouter } from './x-amz-target-ops-works-cmv20161101-create-server'
import { XAmzTargetOpsWorksCMV20161101DeleteBackupRouter } from './x-amz-target-ops-works-cmv20161101-delete-backup'
import { XAmzTargetOpsWorksCMV20161101DeleteServerRouter } from './x-amz-target-ops-works-cmv20161101-delete-server'
import { XAmzTargetOpsWorksCMV20161101DescribeAccountAttributesRouter } from './x-amz-target-ops-works-cmv20161101-describe-account-attributes'
import { XAmzTargetOpsWorksCMV20161101DescribeBackupsRouter } from './x-amz-target-ops-works-cmv20161101-describe-backups'
import { XAmzTargetOpsWorksCMV20161101DescribeEventsRouter } from './x-amz-target-ops-works-cmv20161101-describe-events'
import { XAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusRouter } from './x-amz-target-ops-works-cmv20161101-describe-node-association-status'
import { XAmzTargetOpsWorksCMV20161101DescribeServersRouter } from './x-amz-target-ops-works-cmv20161101-describe-servers'
import { XAmzTargetOpsWorksCMV20161101DisassociateNodeRouter } from './x-amz-target-ops-works-cmv20161101-disassociate-node'
import { XAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeRouter } from './x-amz-target-ops-works-cmv20161101-export-server-engine-attribute'
import { XAmzTargetOpsWorksCMV20161101ListTagsForResourceRouter } from './x-amz-target-ops-works-cmv20161101-list-tags-for-resource'
import { XAmzTargetOpsWorksCMV20161101RestoreServerRouter } from './x-amz-target-ops-works-cmv20161101-restore-server'
import { XAmzTargetOpsWorksCMV20161101StartMaintenanceRouter } from './x-amz-target-ops-works-cmv20161101-start-maintenance'
import { XAmzTargetOpsWorksCMV20161101TagResourceRouter } from './x-amz-target-ops-works-cmv20161101-tag-resource'
import { XAmzTargetOpsWorksCMV20161101UntagResourceRouter } from './x-amz-target-ops-works-cmv20161101-untag-resource'
import { XAmzTargetOpsWorksCMV20161101UpdateServerRouter } from './x-amz-target-ops-works-cmv20161101-update-server'
import { XAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesRouter } from './x-amz-target-ops-works-cmv20161101-update-server-engine-attributes'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetOpsWorksCMV20161101AssociateNode: XAmzTargetOpsWorksCMV20161101AssociateNodeRouter,
  XAmzTargetOpsWorksCMV20161101CreateBackup: XAmzTargetOpsWorksCMV20161101CreateBackupRouter,
  XAmzTargetOpsWorksCMV20161101CreateServer: XAmzTargetOpsWorksCMV20161101CreateServerRouter,
  XAmzTargetOpsWorksCMV20161101DeleteBackup: XAmzTargetOpsWorksCMV20161101DeleteBackupRouter,
  XAmzTargetOpsWorksCMV20161101DeleteServer: XAmzTargetOpsWorksCMV20161101DeleteServerRouter,
  XAmzTargetOpsWorksCMV20161101DescribeAccountAttributes:
    XAmzTargetOpsWorksCMV20161101DescribeAccountAttributesRouter,
  XAmzTargetOpsWorksCMV20161101DescribeBackups: XAmzTargetOpsWorksCMV20161101DescribeBackupsRouter,
  XAmzTargetOpsWorksCMV20161101DescribeEvents: XAmzTargetOpsWorksCMV20161101DescribeEventsRouter,
  XAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus:
    XAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusRouter,
  XAmzTargetOpsWorksCMV20161101DescribeServers: XAmzTargetOpsWorksCMV20161101DescribeServersRouter,
  XAmzTargetOpsWorksCMV20161101DisassociateNode:
    XAmzTargetOpsWorksCMV20161101DisassociateNodeRouter,
  XAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute:
    XAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeRouter,
  XAmzTargetOpsWorksCMV20161101ListTagsForResource:
    XAmzTargetOpsWorksCMV20161101ListTagsForResourceRouter,
  XAmzTargetOpsWorksCMV20161101RestoreServer: XAmzTargetOpsWorksCMV20161101RestoreServerRouter,
  XAmzTargetOpsWorksCMV20161101StartMaintenance:
    XAmzTargetOpsWorksCMV20161101StartMaintenanceRouter,
  XAmzTargetOpsWorksCMV20161101TagResource: XAmzTargetOpsWorksCMV20161101TagResourceRouter,
  XAmzTargetOpsWorksCMV20161101UntagResource: XAmzTargetOpsWorksCMV20161101UntagResourceRouter,
  XAmzTargetOpsWorksCMV20161101UpdateServer: XAmzTargetOpsWorksCMV20161101UpdateServerRouter,
  XAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributes:
    XAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesRouter,
})
