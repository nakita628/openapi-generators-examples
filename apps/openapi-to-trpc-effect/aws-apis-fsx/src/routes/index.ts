import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesRouter } from './x-amz-target-aws-simba-api-service-v20180301-associate-file-system-aliases'
import { XAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskRouter } from './x-amz-target-aws-simba-api-service-v20180301-cancel-data-repository-task'
import { XAmzTargetAWSSimbaAPIServiceV20180301CopyBackupRouter } from './x-amz-target-aws-simba-api-service-v20180301-copy-backup'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateBackupRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-backup'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-data-repository-association'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-data-repository-task'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-file-cache'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-file-system'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-file-system-from-backup'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-snapshot'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-storage-virtual-machine'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-volume'
import { XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupRouter } from './x-amz-target-aws-simba-api-service-v20180301-create-volume-from-backup'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-backup'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-data-repository-association'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-file-cache'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-file-system'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-snapshot'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-storage-virtual-machine'
import { XAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeRouter } from './x-amz-target-aws-simba-api-service-v20180301-delete-volume'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-backups'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-data-repository-associations'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-data-repository-tasks'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-file-caches'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-file-system-aliases'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-file-systems'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-snapshots'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-storage-virtual-machines'
import { XAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesRouter } from './x-amz-target-aws-simba-api-service-v20180301-describe-volumes'
import { XAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesRouter } from './x-amz-target-aws-simba-api-service-v20180301-disassociate-file-system-aliases'
import { XAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceRouter } from './x-amz-target-aws-simba-api-service-v20180301-list-tags-for-resource'
import { XAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksRouter } from './x-amz-target-aws-simba-api-service-v20180301-release-file-system-nfs-v3-locks'
import { XAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotRouter } from './x-amz-target-aws-simba-api-service-v20180301-restore-volume-from-snapshot'
import { XAmzTargetAWSSimbaAPIServiceV20180301TagResourceRouter } from './x-amz-target-aws-simba-api-service-v20180301-tag-resource'
import { XAmzTargetAWSSimbaAPIServiceV20180301UntagResourceRouter } from './x-amz-target-aws-simba-api-service-v20180301-untag-resource'
import { XAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationRouter } from './x-amz-target-aws-simba-api-service-v20180301-update-data-repository-association'
import { XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheRouter } from './x-amz-target-aws-simba-api-service-v20180301-update-file-cache'
import { XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemRouter } from './x-amz-target-aws-simba-api-service-v20180301-update-file-system'
import { XAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotRouter } from './x-amz-target-aws-simba-api-service-v20180301-update-snapshot'
import { XAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineRouter } from './x-amz-target-aws-simba-api-service-v20180301-update-storage-virtual-machine'
import { XAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeRouter } from './x-amz-target-aws-simba-api-service-v20180301-update-volume'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliases:
    XAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTask:
    XAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CopyBackup:
    XAmzTargetAWSSimbaAPIServiceV20180301CopyBackupRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateBackup:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateBackupRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociation:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTask:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateFileCache:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystem:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackup:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshot:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachine:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateVolume:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackup:
    XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteBackup:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociation:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCache:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystem:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshot:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachine:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DeleteVolume:
    XAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeBackups:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociations:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasks:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCaches:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliases:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystems:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshots:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachines:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumes:
    XAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliases:
    XAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResource:
    XAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3Locks:
    XAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshot:
    XAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301TagResource:
    XAmzTargetAWSSimbaAPIServiceV20180301TagResourceRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UntagResource:
    XAmzTargetAWSSimbaAPIServiceV20180301UntagResourceRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociation:
    XAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCache:
    XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystem:
    XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshot:
    XAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachine:
    XAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineRouter,
  XAmzTargetAWSSimbaAPIServiceV20180301UpdateVolume:
    XAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeRouter,
})
