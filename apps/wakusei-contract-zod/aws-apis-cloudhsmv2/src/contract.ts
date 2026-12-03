import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BooleanSchema,
  CopyBackupToRegionRequestSchema,
  CopyBackupToRegionResponseSchema,
  CreateClusterRequestSchema,
  CreateClusterResponseSchema,
  CreateHsmRequestSchema,
  CreateHsmResponseSchema,
  DeleteBackupRequestSchema,
  DeleteBackupResponseSchema,
  DeleteClusterRequestSchema,
  DeleteClusterResponseSchema,
  DeleteHsmRequestSchema,
  DeleteHsmResponseSchema,
  DescribeBackupsResponseSchema,
  DescribeClustersResponseSchema,
  FiltersSchema,
  InitializeClusterRequestSchema,
  InitializeClusterResponseSchema,
  ListTagsResponseSchema,
  ModifyBackupAttributesRequestSchema,
  ModifyBackupAttributesResponseSchema,
  ModifyClusterRequestSchema,
  ModifyClusterResponseSchema,
  ResourceIdSchema,
  RestoreBackupRequestSchema,
  RestoreBackupResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetBaldrApiServiceCopyBackupToRegion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
      description: 'Copy an AWS CloudHSM cluster backup to a different region.',
      successDescription: 'Success',
    })
    .input(CopyBackupToRegionRequestSchema)
    .output(CopyBackupToRegionResponseSchema),
  postXAmzTargetBaldrApiServiceCreateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.CreateCluster',
      description: 'Creates a new AWS CloudHSM cluster.',
      successDescription: 'Success',
    })
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResponseSchema),
  postXAmzTargetBaldrApiServiceCreateHsm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.CreateHsm',
      description:
        'Creates a new hardware security module (HSM) in the specified AWS CloudHSM cluster.',
      successDescription: 'Success',
    })
    .input(CreateHsmRequestSchema)
    .output(CreateHsmResponseSchema),
  postXAmzTargetBaldrApiServiceDeleteBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.DeleteBackup',
      description:
        'Deletes a specified AWS CloudHSM backup. A backup can be restored up to 7 days after the DeleteBackup request is made. For more information on restoring a backup, see <a>RestoreBackup</a>.',
      successDescription: 'Success',
    })
    .input(DeleteBackupRequestSchema)
    .output(DeleteBackupResponseSchema),
  postXAmzTargetBaldrApiServiceDeleteCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.DeleteCluster',
      description:
        'Deletes the specified AWS CloudHSM cluster. Before you can delete a cluster, you must delete all HSMs in the cluster. To see if the cluster contains any HSMs, use <a>DescribeClusters</a>. To delete an HSM, use <a>DeleteHsm</a>.',
      successDescription: 'Success',
    })
    .input(DeleteClusterRequestSchema)
    .output(DeleteClusterResponseSchema),
  postXAmzTargetBaldrApiServiceDeleteHsm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.DeleteHsm',
      description:
        "Deletes the specified HSM. To specify an HSM, you can use its identifier (ID), the IP address of the HSM's elastic network interface (ENI), or the ID of the HSM's ENI. You need to specify only one of these values. To find these values, use <a>DescribeClusters</a>.",
      successDescription: 'Success',
    })
    .input(DeleteHsmRequestSchema)
    .output(DeleteHsmResponseSchema),
  postXAmzTargetBaldrApiServiceDescribeBackups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.DescribeBackups',
      description:
        '<p>Gets information about backups of AWS CloudHSM clusters.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the backups. When the response contains only a subset of backups, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more backups to get.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
              }),
          )
          .exactOptional(),
        SortAscending: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Designates whether or not to sort the return backups by ascending chronological order of generation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeBackupsResponseSchema),
  postXAmzTargetBaldrApiServiceDescribeClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.DescribeClusters',
      description:
        '<p>Gets information about AWS CloudHSM clusters.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the clusters. When the response contains only a subset of clusters, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>DescribeClusters</code> request to get more clusters. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more clusters to get.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeClustersResponseSchema),
  postXAmzTargetBaldrApiServiceInitializeCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.InitializeCluster',
      description:
        "Claims an AWS CloudHSM cluster by submitting the cluster certificate issued by your issuing certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the cluster's CSR, use <a>DescribeClusters</a>.",
      successDescription: 'Success',
    })
    .input(InitializeClusterRequestSchema)
    .output(InitializeClusterResponseSchema),
  postXAmzTargetBaldrApiServiceListTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.ListTags',
      description:
        '<p>Gets a list of tags for the specified AWS CloudHSM cluster.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the tags. When the response contains only a subset of tags, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>ListTags</code> request to get more tags. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more tags to get.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
            }),
        ),
      }),
    )
    .output(ListTagsResponseSchema),
  postXAmzTargetBaldrApiServiceModifyBackupAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
      description: 'Modifies attributes for AWS CloudHSM backup.',
      successDescription: 'Success',
    })
    .input(ModifyBackupAttributesRequestSchema)
    .output(ModifyBackupAttributesResponseSchema),
  postXAmzTargetBaldrApiServiceModifyCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.ModifyCluster',
      description: 'Modifies AWS CloudHSM cluster.',
      successDescription: 'Success',
    })
    .input(ModifyClusterRequestSchema)
    .output(ModifyClusterResponseSchema),
  postXAmzTargetBaldrApiServiceRestoreBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.RestoreBackup',
      description:
        'Restores a specified AWS CloudHSM backup that is in the <code>PENDING_DELETION</code> state. For mor information on deleting a backup, see <a>DeleteBackup</a>.',
      successDescription: 'Success',
    })
    .input(RestoreBackupRequestSchema)
    .output(RestoreBackupResponseSchema),
  postXAmzTargetBaldrApiServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.TagResource',
      description: 'Adds or overwrites one or more tags for the specified AWS CloudHSM cluster.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetBaldrApiServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=BaldrApiService.UntagResource',
      description: 'Removes the specified tag or tags from the specified AWS CloudHSM cluster.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
}
