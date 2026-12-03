import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActivateGatewayInputSchema,
  ActivateGatewayOutputSchema,
  AddCacheInputSchema,
  AddCacheOutputSchema,
  AddTagsToResourceInputSchema,
  AddTagsToResourceOutputSchema,
  AddUploadBufferInputSchema,
  AddUploadBufferOutputSchema,
  AddWorkingStorageInputSchema,
  AddWorkingStorageOutputSchema,
  AssignTapePoolInputSchema,
  AssignTapePoolOutputSchema,
  AssociateFileSystemInputSchema,
  AssociateFileSystemOutputSchema,
  AttachVolumeInputSchema,
  AttachVolumeOutputSchema,
  CancelArchivalInputSchema,
  CancelArchivalOutputSchema,
  CancelRetrievalInputSchema,
  CancelRetrievalOutputSchema,
  CreateCachediSCSIVolumeInputSchema,
  CreateCachediSCSIVolumeOutputSchema,
  CreateNFSFileShareInputSchema,
  CreateNFSFileShareOutputSchema,
  CreateSMBFileShareInputSchema,
  CreateSMBFileShareOutputSchema,
  CreateSnapshotFromVolumeRecoveryPointInputSchema,
  CreateSnapshotFromVolumeRecoveryPointOutputSchema,
  CreateSnapshotInputSchema,
  CreateSnapshotOutputSchema,
  CreateStorediSCSIVolumeInputSchema,
  CreateStorediSCSIVolumeOutputSchema,
  CreateTapePoolInputSchema,
  CreateTapePoolOutputSchema,
  CreateTapeWithBarcodeInputSchema,
  CreateTapeWithBarcodeOutputSchema,
  CreateTapesInputSchema,
  CreateTapesOutputSchema,
  DeleteAutomaticTapeCreationPolicyInputSchema,
  DeleteAutomaticTapeCreationPolicyOutputSchema,
  DeleteBandwidthRateLimitInputSchema,
  DeleteBandwidthRateLimitOutputSchema,
  DeleteChapCredentialsInputSchema,
  DeleteChapCredentialsOutputSchema,
  DeleteFileShareInputSchema,
  DeleteFileShareOutputSchema,
  DeleteGatewayInputSchema,
  DeleteGatewayOutputSchema,
  DeleteSnapshotScheduleInputSchema,
  DeleteSnapshotScheduleOutputSchema,
  DeleteTapeArchiveInputSchema,
  DeleteTapeArchiveOutputSchema,
  DeleteTapeInputSchema,
  DeleteTapeOutputSchema,
  DeleteTapePoolInputSchema,
  DeleteTapePoolOutputSchema,
  DeleteVolumeInputSchema,
  DeleteVolumeOutputSchema,
  DescribeAvailabilityMonitorTestInputSchema,
  DescribeAvailabilityMonitorTestOutputSchema,
  DescribeBandwidthRateLimitInputSchema,
  DescribeBandwidthRateLimitOutputSchema,
  DescribeBandwidthRateLimitScheduleInputSchema,
  DescribeBandwidthRateLimitScheduleOutputSchema,
  DescribeCacheInputSchema,
  DescribeCacheOutputSchema,
  DescribeCachediSCSIVolumesInputSchema,
  DescribeCachediSCSIVolumesOutputSchema,
  DescribeChapCredentialsInputSchema,
  DescribeChapCredentialsOutputSchema,
  DescribeFileSystemAssociationsInputSchema,
  DescribeFileSystemAssociationsOutputSchema,
  DescribeGatewayInformationInputSchema,
  DescribeGatewayInformationOutputSchema,
  DescribeMaintenanceStartTimeInputSchema,
  DescribeMaintenanceStartTimeOutputSchema,
  DescribeNFSFileSharesInputSchema,
  DescribeNFSFileSharesOutputSchema,
  DescribeSMBFileSharesInputSchema,
  DescribeSMBFileSharesOutputSchema,
  DescribeSMBSettingsInputSchema,
  DescribeSMBSettingsOutputSchema,
  DescribeSnapshotScheduleInputSchema,
  DescribeSnapshotScheduleOutputSchema,
  DescribeStorediSCSIVolumesInputSchema,
  DescribeStorediSCSIVolumesOutputSchema,
  DescribeTapeArchivesOutputSchema,
  DescribeTapeRecoveryPointsOutputSchema,
  DescribeTapesOutputSchema,
  DescribeUploadBufferInputSchema,
  DescribeUploadBufferOutputSchema,
  DescribeVTLDevicesOutputSchema,
  DescribeWorkingStorageInputSchema,
  DescribeWorkingStorageOutputSchema,
  DetachVolumeInputSchema,
  DetachVolumeOutputSchema,
  DisableGatewayInputSchema,
  DisableGatewayOutputSchema,
  DisassociateFileSystemInputSchema,
  DisassociateFileSystemOutputSchema,
  GatewayARNSchema,
  JoinDomainInputSchema,
  JoinDomainOutputSchema,
  ListAutomaticTapeCreationPoliciesInputSchema,
  ListAutomaticTapeCreationPoliciesOutputSchema,
  ListFileSharesOutputSchema,
  ListFileSystemAssociationsOutputSchema,
  ListGatewaysOutputSchema,
  ListLocalDisksInputSchema,
  ListLocalDisksOutputSchema,
  ListTagsForResourceOutputSchema,
  ListTapePoolsOutputSchema,
  ListTapesOutputSchema,
  ListVolumeInitiatorsInputSchema,
  ListVolumeInitiatorsOutputSchema,
  ListVolumeRecoveryPointsInputSchema,
  ListVolumeRecoveryPointsOutputSchema,
  ListVolumesOutputSchema,
  NotifyWhenUploadedInputSchema,
  NotifyWhenUploadedOutputSchema,
  PoolARNsSchema,
  RefreshCacheInputSchema,
  RefreshCacheOutputSchema,
  RemoveTagsFromResourceInputSchema,
  RemoveTagsFromResourceOutputSchema,
  ResetCacheInputSchema,
  ResetCacheOutputSchema,
  ResourceARNSchema,
  RetrieveTapeArchiveInputSchema,
  RetrieveTapeArchiveOutputSchema,
  RetrieveTapeRecoveryPointInputSchema,
  RetrieveTapeRecoveryPointOutputSchema,
  SetLocalConsolePasswordInputSchema,
  SetLocalConsolePasswordOutputSchema,
  SetSMBGuestPasswordInputSchema,
  SetSMBGuestPasswordOutputSchema,
  ShutdownGatewayInputSchema,
  ShutdownGatewayOutputSchema,
  StartAvailabilityMonitorTestInputSchema,
  StartAvailabilityMonitorTestOutputSchema,
  StartGatewayInputSchema,
  StartGatewayOutputSchema,
  TapeARNsSchema,
  UpdateAutomaticTapeCreationPolicyInputSchema,
  UpdateAutomaticTapeCreationPolicyOutputSchema,
  UpdateBandwidthRateLimitInputSchema,
  UpdateBandwidthRateLimitOutputSchema,
  UpdateBandwidthRateLimitScheduleInputSchema,
  UpdateBandwidthRateLimitScheduleOutputSchema,
  UpdateChapCredentialsInputSchema,
  UpdateChapCredentialsOutputSchema,
  UpdateFileSystemAssociationInputSchema,
  UpdateFileSystemAssociationOutputSchema,
  UpdateGatewayInformationInputSchema,
  UpdateGatewayInformationOutputSchema,
  UpdateGatewaySoftwareNowInputSchema,
  UpdateGatewaySoftwareNowOutputSchema,
  UpdateMaintenanceStartTimeInputSchema,
  UpdateMaintenanceStartTimeOutputSchema,
  UpdateNFSFileShareInputSchema,
  UpdateNFSFileShareOutputSchema,
  UpdateSMBFileShareInputSchema,
  UpdateSMBFileShareOutputSchema,
  UpdateSMBFileShareVisibilityInputSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
  UpdateSMBLocalGroupsInputSchema,
  UpdateSMBLocalGroupsOutputSchema,
  UpdateSMBSecurityStrategyInputSchema,
  UpdateSMBSecurityStrategyOutputSchema,
  UpdateSnapshotScheduleInputSchema,
  UpdateSnapshotScheduleOutputSchema,
  UpdateVTLDeviceTypeInputSchema,
  UpdateVTLDeviceTypeOutputSchema,
  VTLDeviceARNsSchema,
} from './components'

export const contract = {
  postXAmzTargetStorageGateway20130630ActivateGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ActivateGateway',
      description:
        '<p>Activates the gateway you previously deployed on your host. In the activation process, you specify information such as the Amazon Web Services Region that you want to use for storing snapshots or tapes, the time zone for scheduled snapshots the gateway snapshot schedule window, an activation key, and a name for your gateway. The activation process also associates your gateway with your account. For more information, see <a>UpdateGatewayInformation</a>.</p> <note> <p>You must turn on the gateway VM before you can activate your gateway.</p> </note>',
      successDescription: 'Success',
    })
    .input(ActivateGatewayInputSchema)
    .output(ActivateGatewayOutputSchema),
  postXAmzTargetStorageGateway20130630AddCache: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AddCache',
      description:
        '<p>Configures one or more gateway local disks as cache for a gateway. This operation is only supported in the cached volume, tape, and file gateway type (see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html">How Storage Gateway works (architecture)</a>.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add cache, and one or more disk IDs that you want to configure as cache.</p>',
      successDescription: 'Success',
    })
    .input(AddCacheInputSchema)
    .output(AddCacheOutputSchema),
  postXAmzTargetStorageGateway20130630AddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AddTagsToResource',
      description:
        '<p>Adds one or more tags to the specified resource. You use tags to add metadata to resources, which you can use to categorize these resources. For example, you can categorize resources by purpose, owner, environment, or team. Each tag consists of a key and a value, which you define. You can add tags to the following Storage Gateway resources:</p> <ul> <li> <p>Storage gateways of all types</p> </li> <li> <p>Storage volumes</p> </li> <li> <p>Virtual tapes</p> </li> <li> <p>NFS and SMB file shares</p> </li> <li> <p>File System associations</p> </li> </ul> <p>You can create a maximum of 50 tags for each resource. Virtual tapes and storage volumes that are recovered to a new gateway maintain their tags.</p>',
      successDescription: 'Success',
    })
    .input(AddTagsToResourceInputSchema)
    .output(AddTagsToResourceOutputSchema),
  postXAmzTargetStorageGateway20130630AddUploadBuffer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer',
      description:
        '<p>Configures one or more gateway local disks as upload buffer for a specified gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add upload buffer, and one or more disk IDs that you want to configure as upload buffer.</p>',
      successDescription: 'Success',
    })
    .input(AddUploadBufferInputSchema)
    .output(AddUploadBufferOutputSchema),
  postXAmzTargetStorageGateway20130630AddWorkingStorage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage',
      description:
        '<p>Configures one or more gateway local disks as working storage for a gateway. This operation is only supported in the stored volume gateway type. This operation is deprecated in cached volume API version 20120630. Use <a>AddUploadBuffer</a> instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the <a>AddUploadBuffer</a> operation to add upload buffer to a stored volume gateway.</p> </note> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add working storage, and one or more disk IDs that you want to configure as working storage.</p>',
      successDescription: 'Success',
    })
    .input(AddWorkingStorageInputSchema)
    .output(AddWorkingStorageOutputSchema),
  postXAmzTargetStorageGateway20130630AssignTapePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AssignTapePool',
      description:
        'Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      successDescription: 'Success',
    })
    .input(AssignTapePoolInputSchema)
    .output(AssignTapePoolOutputSchema),
  postXAmzTargetStorageGateway20130630AssociateFileSystem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem',
      description:
        'Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type.',
      successDescription: 'Success',
    })
    .input(AssociateFileSystemInputSchema)
    .output(AssociateFileSystemOutputSchema),
  postXAmzTargetStorageGateway20130630AttachVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.AttachVolume',
      description:
        'Connects a volume to an iSCSI connection and then attaches the volume to the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance.',
      successDescription: 'Success',
    })
    .input(AttachVolumeInputSchema)
    .output(AttachVolumeOutputSchema),
  postXAmzTargetStorageGateway20130630CancelArchival: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CancelArchival',
      description:
        'Cancels archiving of a virtual tape to the virtual tape shelf (VTS) after the archiving process is initiated. This operation is only supported in the tape gateway type.',
      successDescription: 'Success',
    })
    .input(CancelArchivalInputSchema)
    .output(CancelArchivalOutputSchema),
  postXAmzTargetStorageGateway20130630CancelRetrieval: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval',
      description:
        'Cancels retrieval of a virtual tape from the virtual tape shelf (VTS) to a gateway after the retrieval process is initiated. The virtual tape is returned to the VTS. This operation is only supported in the tape gateway type.',
      successDescription: 'Success',
    })
    .input(CancelRetrievalInputSchema)
    .output(CancelRetrievalOutputSchema),
  postXAmzTargetStorageGateway20130630CreateCachediSCSIVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume',
      description:
        '<p>Creates a cached volume on a specified cached volume gateway. This operation is only supported in the cached volume gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create a cached volume. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note> <p>In the request, you must specify the gateway, size of the volume in bytes, the iSCSI target name, an IP address on which to expose the target, and a unique client token. In response, the gateway creates the volume and returns information about it. This information includes the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p> <p>Optionally, you can provide the ARN for an existing volume as the <code>SourceVolumeARN</code> for this cached volume, which creates an exact copy of the existing volume’s latest recovery point. The <code>VolumeSizeInBytes</code> value must be equal to or larger than the size of the copied volume, in bytes.</p>',
      successDescription: 'Success',
    })
    .input(CreateCachediSCSIVolumeInputSchema)
    .output(CreateCachediSCSIVolumeOutputSchema),
  postXAmzTargetStorageGateway20130630CreateNFSFileShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare',
      description:
        '<p>Creates a Network File System (NFS) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an NFS interface. This operation is only supported for S3 File Gateways.</p> <important> <p>S3 File gateway requires Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your S3 File Gateway in. If Amazon Web Services STS is not activated in the Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>S3 File Gateways do not support creating hard or symbolic links on a file share.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateNFSFileShareInputSchema)
    .output(CreateNFSFileShareOutputSchema),
  postXAmzTargetStorageGateway20130630CreateSMBFileShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare',
      description:
        '<p>Creates a Server Message Block (SMB) file share on an existing S3 File Gateway. In Storage Gateway, a file share is a file system mount point backed by Amazon S3 cloud storage. Storage Gateway exposes file shares using an SMB interface. This operation is only supported for S3 File Gateways.</p> <important> <p>S3 File Gateways require Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure that Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your S3 File Gateway in. If Amazon Web Services STS is not activated in this Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>File gateways don\'t support creating hard or symbolic links on a file share.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateSMBFileShareInputSchema)
    .output(CreateSMBFileShareOutputSchema),
  postXAmzTargetStorageGateway20130630CreateSnapshot: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateSnapshot',
      description:
        '<p>Initiates a snapshot of a volume.</p> <p>Storage Gateway provides the ability to back up point-in-time snapshots of your data to Amazon Simple Storage (Amazon S3) for durable off-site recovery, and also import the data to an Amazon Elastic Block Store (EBS) volume in Amazon Elastic Compute Cloud (EC2). You can take snapshots of your gateway volume on a scheduled or ad hoc basis. This API enables you to take an ad hoc snapshot. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#SchedulingSnapshot">Editing a snapshot schedule</a>.</p> <p>In the <code>CreateSnapshot</code> request, you identify the volume by providing its Amazon Resource Name (ARN). You must also provide description for the snapshot. When Storage Gateway takes the snapshot of specified volume, the snapshot and description appears in the Storage Gateway console. In response, Storage Gateway returns you a snapshot ID. You can use this snapshot ID to check the snapshot progress or later use it when you want to create a volume from a snapshot. This operation is only supported in stored and cached volume gateway type.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html">DescribeSnapshots</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteSnapshot.html">DeleteSnapshot</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note> <important> <p>Volume and snapshot IDs are changing to a longer length ID format. For more information, see the important note on the <a href="https://docs.aws.amazon.com/storagegateway/latest/APIReference/Welcome.html">Welcome</a> page.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreateSnapshotInputSchema)
    .output(CreateSnapshotOutputSchema),
  postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint',
      description:
        '<p>Initiates a snapshot of a gateway from a volume recovery point. This operation is only supported in the cached volume gateway type.</p> <p>A volume recovery point is a point in time at which all data of the volume is consistent and from which you can create a snapshot. To get a list of volume recovery point for cached volume gateway, use <a>ListVolumeRecoveryPoints</a>.</p> <p>In the <code>CreateSnapshotFromVolumeRecoveryPoint</code> request, you identify the volume by providing its Amazon Resource Name (ARN). You must also provide a description for the snapshot. When the gateway takes a snapshot of the specified volume, the snapshot and its description appear in the Storage Gateway console. In response, the gateway returns you a snapshot ID. You can use this snapshot ID to check the snapshot progress or later use it when you want to create a volume from a snapshot.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html">DescribeSnapshots</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteSnapshot.html">DeleteSnapshot</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateSnapshotFromVolumeRecoveryPointInputSchema)
    .output(CreateSnapshotFromVolumeRecoveryPointOutputSchema),
  postXAmzTargetStorageGateway20130630CreateStorediSCSIVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume',
      description:
        '<p>Creates a volume on a specified gateway. This operation is only supported in the stored volume gateway type.</p> <p>The size of the volume to create is inferred from the disk size. You can choose to preserve existing data on the disk, create volume from an existing snapshot, or create an empty volume. If you choose to create an empty gateway volume, then any existing data on the disk is erased.</p> <p>In the request, you must specify the gateway and the disk information on which you are creating the volume. In response, the gateway creates the volume and returns volume information such as the volume Amazon Resource Name (ARN), its size, and the iSCSI target ARN that initiators can use to connect to the volume target.</p>',
      successDescription: 'Success',
    })
    .input(CreateStorediSCSIVolumeInputSchema)
    .output(CreateStorediSCSIVolumeOutputSchema),
  postXAmzTargetStorageGateway20130630CreateTapePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateTapePool',
      description:
        'Creates a new custom tape pool. You can use custom tape pool to enable tape retention lock on tapes that are archived in the custom pool.',
      successDescription: 'Success',
    })
    .input(CreateTapePoolInputSchema)
    .output(CreateTapePoolOutputSchema),
  postXAmzTargetStorageGateway20130630CreateTapeWithBarcode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode',
      description:
        '<p>Creates a virtual tape by using your own barcode. You write data to the virtual tape and then archive the tape. A barcode is unique and cannot be reused if it has already been used on a tape. This applies to barcodes used on deleted tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create a virtual tape. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateTapeWithBarcodeInputSchema)
    .output(CreateTapeWithBarcodeOutputSchema),
  postXAmzTargetStorageGateway20130630CreateTapes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.CreateTapes',
      description:
        '<p>Creates one or more virtual tapes. You write data to the virtual tapes and then archive the tapes. This operation is only supported in the tape gateway type.</p> <note> <p>Cache storage must be allocated to the gateway before you can create virtual tapes. Use the <a>AddCache</a> operation to add cache storage to a gateway.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateTapesInputSchema)
    .output(CreateTapesOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
      description:
        'Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy.',
      successDescription: 'Success',
    })
    .input(DeleteAutomaticTapeCreationPolicyInputSchema)
    .output(DeleteAutomaticTapeCreationPolicyOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
      description:
        'Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types.',
      successDescription: 'Success',
    })
    .input(DeleteBandwidthRateLimitInputSchema)
    .output(DeleteBandwidthRateLimitOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteChapCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
      description:
        'Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types.',
      successDescription: 'Success',
    })
    .input(DeleteChapCredentialsInputSchema)
    .output(DeleteChapCredentialsOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteFileShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare',
      description:
        'Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
      successDescription: 'Success',
    })
    .input(DeleteFileShareInputSchema)
    .output(DeleteFileShareOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteGateway',
      description:
        '<p>Deletes a gateway. To specify which gateway to delete, use the Amazon Resource Name (ARN) of the gateway in your request. The operation deletes the gateway; however, it does not delete the gateway virtual machine (VM) from your host computer.</p> <p>After you delete a gateway, you cannot reactivate it. Completed snapshots of the gateway volumes are not deleted upon deleting the gateway, however, pending snapshots will not complete. After you delete a gateway, your next step is to remove it from your environment.</p> <important> <p>You no longer pay software charges after the gateway is deleted; however, your existing Amazon EBS snapshots persist and you will continue to be billed for these snapshots. You can choose to remove all remaining Amazon EBS snapshots by canceling your Amazon EC2 subscription.  If you prefer not to cancel your Amazon EC2 subscription, you can delete your snapshots using the Amazon EC2 console. For more information, see the <a href="http://aws.amazon.com/storagegateway">Storage Gateway detail page</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteGatewayInputSchema)
    .output(DeleteGatewayOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule',
      description:
        '<p>Deletes a snapshot of a volume.</p> <p>You can take snapshots of your gateway volumes on a scheduled or ad hoc basis. This API action enables you to delete a snapshot schedule for a volume. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/backing-up-volumes.html">Backing up your volumes</a>. In the <code>DeleteSnapshotSchedule</code> request, you identify the volume by providing its Amazon Resource Name (ARN). This operation is only supported for cached volume gateway types.</p> <note> <p>To list or delete a snapshot, you must use the Amazon EC2 API. For more information, go to <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteSnapshotScheduleInputSchema)
    .output(DeleteSnapshotScheduleOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteTape: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteTape',
      description:
        'Deletes the specified virtual tape. This operation is only supported in the tape gateway type.',
      successDescription: 'Success',
    })
    .input(DeleteTapeInputSchema)
    .output(DeleteTapeOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteTapeArchive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive',
      description:
        'Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.',
      successDescription: 'Success',
    })
    .input(DeleteTapeArchiveInputSchema)
    .output(DeleteTapeArchiveOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteTapePool: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool',
      description:
        'Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool.',
      successDescription: 'Success',
    })
    .input(DeleteTapePoolInputSchema)
    .output(DeleteTapePoolOutputSchema),
  postXAmzTargetStorageGateway20130630DeleteVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DeleteVolume',
      description:
        '<p>Deletes the specified storage volume that you previously created using the <a>CreateCachediSCSIVolume</a> or <a>CreateStorediSCSIVolume</a> API. This operation is only supported in the cached volume and stored volume types. For stored volume gateways, the local disk that was configured as the storage volume is not deleted. You can reuse the local disk to create another storage volume.</p> <p>Before you delete a volume, make sure there are no iSCSI connections to the volume you are deleting. You should also make sure there is no snapshot in progress. You can use the Amazon Elastic Compute Cloud (Amazon EC2) API to query snapshots on the volume you are deleting and check the snapshot status. For more information, go to <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.</p> <p>In the request, you must provide the Amazon Resource Name (ARN) of the storage volume you want to delete.</p>',
      successDescription: 'Success',
    })
    .input(DeleteVolumeInputSchema)
    .output(DeleteVolumeOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
      description:
        "Returns information about the most recent high availability monitoring test that was performed on the host in a cluster. If a test isn't performed, the status and start time in the response would be null.",
      successDescription: 'Success',
    })
    .input(DescribeAvailabilityMonitorTestInputSchema)
    .output(DescribeAvailabilityMonitorTestOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit',
      description:
        '<p>Returns the bandwidth rate limits of a gateway. By default, these limits are not set, which means no bandwidth rate limiting is in effect. This operation is supported only for the stored volume, cached volume, and tape gateway types. To describe bandwidth rate limits for S3 file gateways, use <a>DescribeBandwidthRateLimitSchedule</a>.</p> <p>This operation returns a value for a bandwidth rate limit only if the limit is set. If no limits are set for the gateway, then this operation returns only the gateway ARN in the response body. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.</p>',
      successDescription: 'Success',
    })
    .input(DescribeBandwidthRateLimitInputSchema)
    .output(DescribeBandwidthRateLimitOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule',
      description:
        "<p> Returns information about the bandwidth rate limit schedule of a gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.</p> <p>This operation returns information about a gateway's bandwidth rate limit schedule. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. </p> <p> A bandwidth rate limit interval consists of one or more days of the week, a start hour and minute, an ending hour and minute, and bandwidth rate limits for uploading and downloading </p> <p> If no bandwidth rate limit schedule intervals are set for the gateway, this operation returns an empty response. To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
      successDescription: 'Success',
    })
    .input(DescribeBandwidthRateLimitScheduleInputSchema)
    .output(DescribeBandwidthRateLimitScheduleOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeCache: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeCache',
      description:
        '<p>Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types.</p> <p>The response includes disk IDs that are configured as cache, and it includes the amount of cache allocated and used.</p>',
      successDescription: 'Success',
    })
    .input(DescribeCacheInputSchema)
    .output(DescribeCacheOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
      description:
        '<p>Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types.</p> <p>The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume Amazon Resource Name (ARN).</p>',
      successDescription: 'Success',
    })
    .input(DescribeCachediSCSIVolumesInputSchema)
    .output(DescribeCachediSCSIVolumesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeChapCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
      description:
        'Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types.',
      successDescription: 'Success',
    })
    .input(DescribeChapCredentialsInputSchema)
    .output(DescribeChapCredentialsOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeFileSystemAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
      description:
        'Gets the file system association information. This operation is only supported for FSx File Gateways.',
      successDescription: 'Success',
    })
    .input(DescribeFileSystemAssociationsInputSchema)
    .output(DescribeFileSystemAssociationsOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeGatewayInformation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation',
      description:
        'Returns metadata about a gateway such as its name, network interfaces, configured time zone, and the state (whether the gateway is running or not). To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.',
      successDescription: 'Success',
    })
    .input(DescribeGatewayInformationInputSchema)
    .output(DescribeGatewayInformationOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTime: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
      description:
        "Returns your gateway's weekly maintenance start time including the day and time of the week. Note that values are in terms of the gateway's time zone.",
      successDescription: 'Success',
    })
    .input(DescribeMaintenanceStartTimeInputSchema)
    .output(DescribeMaintenanceStartTimeOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeNFSFileShares: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares',
      description:
        'Gets a description for one or more Network File System (NFS) file shares from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
      successDescription: 'Success',
    })
    .input(DescribeNFSFileSharesInputSchema)
    .output(DescribeNFSFileSharesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeSMBFileShares: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares',
      description:
        'Gets a description for one or more Server Message Block (SMB) file shares from a S3 File Gateway. This operation is only supported for S3 File Gateways.',
      successDescription: 'Success',
    })
    .input(DescribeSMBFileSharesInputSchema)
    .output(DescribeSMBFileSharesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeSMBSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings',
      description:
        'Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways.',
      successDescription: 'Success',
    })
    .input(DescribeSMBSettingsInputSchema)
    .output(DescribeSMBSettingsOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
      description:
        'Describes the snapshot schedule for the specified gateway volume. The snapshot schedule information includes intervals at which snapshots are automatically initiated on the volume. This operation is only supported in the cached volume and stored volume types.',
      successDescription: 'Success',
    })
    .input(DescribeSnapshotScheduleInputSchema)
    .output(DescribeSnapshotScheduleOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes',
      description:
        'Returns the description of the gateway volumes specified in the request. The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume ARNs. This operation is only supported in stored volume gateway type.',
      successDescription: 'Success',
    })
    .input(DescribeStorediSCSIVolumesInputSchema)
    .output(DescribeStorediSCSIVolumesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeTapeArchives: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
      description:
        '<p>Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.</p> <p>If a specific <code>TapeARN</code> is not specified, Storage Gateway returns a description of all virtual tapes found in the VTS associated with your account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        TapeARNs: z
          .intersection(
            TapeARNsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTapeArchivesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
      description:
        '<p>Returns a list of virtual tape recovery points that are available for the specified tape gateway.</p> <p>A recovery point is a point-in-time view of a virtual tape at which all the data on the virtual tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway. This operation is only supported in the tape gateway type.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema,
      }),
    )
    .output(DescribeTapeRecoveryPointsOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeTapes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeTapes',
      description:
        'Returns a description of the specified Amazon Resource Name (ARN) of virtual tapes. If a <code>TapeARN</code> is not specified, returns a description of all virtual tapes associated with the specified gateway. This operation is only supported in the tape gateway type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema,
        TapeARNs: z
          .intersection(
            TapeARNsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTapesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeUploadBuffer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer',
      description:
        '<p>Returns information about the upload buffer of a gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>The response includes disk IDs that are configured as upload buffer space, and it includes the amount of upload buffer space allocated and used.</p>',
      successDescription: 'Success',
    })
    .input(DescribeUploadBufferInputSchema)
    .output(DescribeUploadBufferOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeVTLDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices',
      description:
        '<p>Returns a description of virtual tape library (VTL) devices for the specified tape gateway. In the response, Storage Gateway returns VTL device information.</p> <p>This operation is only supported in the tape gateway type.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema,
        VTLDeviceARNs: z
          .intersection(
            VTLDeviceARNsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeVTLDevicesOutputSchema),
  postXAmzTargetStorageGateway20130630DescribeWorkingStorage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage',
      description:
        '<p>Returns information about the working storage of a gateway. This operation is only supported in the stored volumes gateway type. This operation is deprecated in cached volumes API version (20120630). Use DescribeUploadBuffer instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the DescribeUploadBuffer operation to add upload buffer to a stored volume gateway.</p> </note> <p>The response includes disk IDs that are configured as working storage, and it includes the amount of working storage allocated and used.</p>',
      successDescription: 'Success',
    })
    .input(DescribeWorkingStorageInputSchema)
    .output(DescribeWorkingStorageOutputSchema),
  postXAmzTargetStorageGateway20130630DetachVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DetachVolume',
      description:
        'Disconnects a volume from an iSCSI connection and then detaches the volume from the specified gateway. Detaching and attaching a volume enables you to recover your data from one gateway to a different gateway without creating a snapshot. It also makes it easier to move your volumes from an on-premises gateway to a gateway hosted on an Amazon EC2 instance. This operation is only supported in the volume gateway type.',
      successDescription: 'Success',
    })
    .input(DetachVolumeInputSchema)
    .output(DetachVolumeOutputSchema),
  postXAmzTargetStorageGateway20130630DisableGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DisableGateway',
      description:
        '<p>Disables a tape gateway when the gateway is no longer functioning. For example, if your gateway VM is damaged, you can disable the gateway so you can recover virtual tapes.</p> <p>Use this operation for a tape gateway that is not reachable or not functioning. This operation is only supported in the tape gateway type.</p> <important> <p>After a gateway is disabled, it cannot be enabled.</p> </important>',
      successDescription: 'Success',
    })
    .input(DisableGatewayInputSchema)
    .output(DisableGatewayOutputSchema),
  postXAmzTargetStorageGateway20130630DisassociateFileSystem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem',
      description:
        'Disassociates an Amazon FSx file system from the specified gateway. After the disassociation process finishes, the gateway can no longer access the Amazon FSx file system. This operation is only supported in the FSx File Gateway type.',
      successDescription: 'Success',
    })
    .input(DisassociateFileSystemInputSchema)
    .output(DisassociateFileSystemOutputSchema),
  postXAmzTargetStorageGateway20130630JoinDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.JoinDomain',
      description:
        'Adds a file gateway to an Active Directory domain. This operation is only supported for file gateways that support the SMB file protocol.',
      successDescription: 'Success',
    })
    .input(JoinDomainInputSchema)
    .output(JoinDomainOutputSchema),
  postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
      description:
        '<p>Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list.</p> <p>This operation is only supported for tape gateways.</p>',
      successDescription: 'Success',
    })
    .input(ListAutomaticTapeCreationPoliciesInputSchema)
    .output(ListAutomaticTapeCreationPoliciesOutputSchema),
  postXAmzTargetStorageGateway20130630ListFileShares: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListFileShares',
      description:
        'Gets a list of the file shares for a specific S3 File Gateway, or the list of file shares that belong to the calling user account. This operation is only supported for S3 File Gateways.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: z
          .intersection(
            GatewayARNSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFileSharesOutputSchema),
  postXAmzTargetStorageGateway20130630ListFileSystemAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
      description:
        'Gets a list of <code>FileSystemAssociationSummary</code> objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema.exactOptional(),
      }),
    )
    .output(ListFileSystemAssociationsOutputSchema),
  postXAmzTargetStorageGateway20130630ListGateways: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListGateways',
      description:
        '<p>Lists gateways owned by an Amazon Web Services account in an Amazon Web Services Region specified in the request. The returned list is ordered by gateway Amazon Resource Name (ARN).</p> <p>By default, the operation returns a maximum of 100 gateways. This operation supports pagination that allows you to optionally reduce the number of gateways returned in a response.</p> <p>If you have more gateways than are returned in a response (that is, the response returns only a truncated list of your gateways), the response contains a marker that you can specify in your next request to fetch the next page of gateways.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }))
    .output(ListGatewaysOutputSchema),
  postXAmzTargetStorageGateway20130630ListLocalDisks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListLocalDisks',
      description:
        "<p>Returns a list of the gateway's local disks. To specify which gateway to describe, you use the Amazon Resource Name (ARN) of the gateway in the body of the request.</p> <p>The request returns a list of all disks, specifying which are configured as working storage, cache storage, or stored volume or not configured at all. The response includes a <code>DiskStatus</code> field. This field can have a value of present (the disk is available to use), missing (the disk is no longer connected to the gateway), or mismatch (the disk node is occupied by a disk that has incorrect metadata or the disk content is corrupted).</p>",
      successDescription: 'Success',
    })
    .input(ListLocalDisksInputSchema)
    .output(ListLocalDisksOutputSchema),
  postXAmzTargetStorageGateway20130630ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
      description:
        'Lists the tags that have been added to the specified resource. This operation is supported in storage gateways of all types.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ResourceARN: z.intersection(
          ResourceARNSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetStorageGateway20130630ListTapePools: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListTapePools',
      description:
        "<p>Lists custom tape pools. You specify custom tape pools to list by specifying one or more custom tape pool Amazon Resource Names (ARNs). If you don't specify a custom tape pool ARN, the operation lists all custom tape pools.</p> <p>This operation supports pagination. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tape pools in the response. If the number of tape pools returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tape pools.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        PoolARNs: z
          .intersection(
            PoolARNsSchema,
            z
              .any()
              .meta({
                description:
                  "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTapePoolsOutputSchema),
  postXAmzTargetStorageGateway20130630ListTapes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListTapes',
      description:
        "<p>Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS.</p> <p>This operation supports pagination. By default, the operation returns a maximum of up to 100 tapes. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tapes in the response. If the number of tapes returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tapes. This operation is only supported in the tape gateway type.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        TapeARNs: TapeARNsSchema.exactOptional(),
      }),
    )
    .output(ListTapesOutputSchema),
  postXAmzTargetStorageGateway20130630ListVolumeInitiators: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
      description:
        'Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types.',
      successDescription: 'Success',
    })
    .input(ListVolumeInitiatorsInputSchema)
    .output(ListVolumeInitiatorsOutputSchema),
  postXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
      description:
        '<p>Lists the recovery points for a specified gateway. This operation is only supported in the cached volume gateway type.</p> <p>Each cache volume has one recovery point. A volume recovery point is a point in time at which all data of the volume is consistent and from which you can create a snapshot or clone a new cached volume from a source volume. To create a snapshot from a volume recovery point use the <a>CreateSnapshotFromVolumeRecoveryPoint</a> operation.</p>',
      successDescription: 'Success',
    })
    .input(ListVolumeRecoveryPointsInputSchema)
    .output(ListVolumeRecoveryPointsOutputSchema),
  postXAmzTargetStorageGateway20130630ListVolumes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ListVolumes',
      description:
        '<p>Lists the iSCSI stored volumes of a gateway. Results are sorted by volume ARN. The response includes only the volume ARNs. If you want additional volume information, use the <a>DescribeStorediSCSIVolumes</a> or the <a>DescribeCachediSCSIVolumes</a> API.</p> <p>The operation supports pagination. By default, the operation returns a maximum of up to 100 volumes. You can optionally specify the <code>Limit</code> field in the body to limit the number of volumes in the response. If the number of volumes returned in the response is truncated, the response includes a Marker field. You can use this Marker value in your subsequent request to retrieve the next set of volumes. This operation is only supported in the cached volume and stored volume gateway types.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema.exactOptional(),
      }),
    )
    .output(ListVolumesOutputSchema),
  postXAmzTargetStorageGateway20130630NotifyWhenUploaded: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded',
      description:
        '<p>Sends you notification through CloudWatch Events when all files written to your file share have been uploaded to S3. Amazon S3.</p> <p>Storage Gateway can send a notification through Amazon CloudWatch Events when all files written to your file share up to that point in time have been uploaded to Amazon S3. These files include files written to the file share up to the time that you make a request for notification. When the upload is done, Storage Gateway sends you notification through an Amazon CloudWatch Event. You can configure CloudWatch Events to send the notification through event targets such as Amazon SNS or Lambda function. This operation is only supported for S3 File Gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-upload-notification">Getting file upload notification</a> in the <i>Storage Gateway User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(NotifyWhenUploadedInputSchema)
    .output(NotifyWhenUploadedOutputSchema),
  postXAmzTargetStorageGateway20130630RefreshCache: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.RefreshCache',
      description:
        '<p>Refreshes the cached inventory of objects for the specified file share. This operation finds objects in the Amazon S3 bucket that were added, removed, or replaced since the gateway last listed the bucket\'s contents and cached the results. This operation does not import files into the S3 File Gateway cache storage. It only updates the cached inventory to reflect changes in the inventory of the objects in the S3 bucket. This operation is only supported in the S3 File Gateway types.</p> <p>You can subscribe to be notified through an Amazon CloudWatch event when your <code>RefreshCache</code> operation completes. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>. This operation is Only supported for S3 File Gateways.</p> <p>When this API is called, it only initiates the refresh operation. When the API call completes and returns a success code, it doesn\'t necessarily mean that the file refresh has completed. You should use the refresh-complete notification to determine that the operation has completed before you check for new files on the gateway file share. You can subscribe to be notified through a CloudWatch event when your <code>RefreshCache</code> operation completes.</p> <p>Throttle limit: This API is asynchronous, so the gateway will accept no more than two refreshes at any time. We recommend using the refresh-complete CloudWatch event notification before issuing additional requests. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>.</p> <important> <ul> <li> <p>Wait at least 60 seconds between consecutive RefreshCache API requests.</p> </li> <li> <p>RefreshCache does not evict cache entries if invoked consecutively within 60 seconds of a previous RefreshCache request.</p> </li> <li> <p>If you invoke the RefreshCache API when two requests are already being processed, any new request will cause an <code>InvalidGatewayRequestException</code> error because too many requests were sent to the server.</p> </li> </ul> </important> <note> <p>The S3 bucket name does not need to be included when entering the list of folders in the FolderList parameter.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(RefreshCacheInputSchema)
    .output(RefreshCacheOutputSchema),
  postXAmzTargetStorageGateway20130630RemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
      description:
        'Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types.',
      successDescription: 'Success',
    })
    .input(RemoveTagsFromResourceInputSchema)
    .output(RemoveTagsFromResourceOutputSchema),
  postXAmzTargetStorageGateway20130630ResetCache: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ResetCache',
      description:
        '<p>Resets all cache disks that have encountered an error and makes the disks available for reconfiguration as cache storage. If your cache disk encounters an error, the gateway prevents read and write operations on virtual tapes in the gateway. For example, an error can occur when a disk is corrupted or removed from the gateway. When a cache is reset, the gateway loses its cache storage. At this point, you can reconfigure the disks as cache disks. This operation is only supported in the cached volume and tape types.</p> <important> <p>If the cache disk you are resetting contains data that has not been uploaded to Amazon S3 yet, that data can be lost. After you reset cache disks, there will be no configured cache disks left in the gateway, so you must configure at least one new cache disk for your gateway to function properly.</p> </important>',
      successDescription: 'Success',
    })
    .input(ResetCacheInputSchema)
    .output(ResetCacheOutputSchema),
  postXAmzTargetStorageGateway20130630RetrieveTapeArchive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive',
      description:
        '<p>Retrieves an archived virtual tape from the virtual tape shelf (VTS) to a tape gateway. Virtual tapes archived in the VTS are not associated with any gateway. However after a tape is retrieved, it is associated with a gateway, even though it is also listed in the VTS, that is, archive. This operation is only supported in the tape gateway type.</p> <p>Once a tape is successfully retrieved to a gateway, it cannot be retrieved again to another gateway. You must archive the tape again before you can retrieve it to another gateway. This operation is only supported in the tape gateway type.</p>',
      successDescription: 'Success',
    })
    .input(RetrieveTapeArchiveInputSchema)
    .output(RetrieveTapeArchiveOutputSchema),
  postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
      description:
        '<p>Retrieves the recovery point for the specified virtual tape. This operation is only supported in the tape gateway type.</p> <p>A recovery point is a point in time view of a virtual tape at which all the data on the tape is consistent. If your gateway crashes, virtual tapes that have recovery points can be recovered to a new gateway.</p> <note> <p>The virtual tape can be retrieved to only one gateway. The retrieved tape is read-only. The virtual tape can be retrieved to only a tape gateway. There is no charge for retrieving recovery points.</p> </note>',
      successDescription: 'Success',
    })
    .input(RetrieveTapeRecoveryPointInputSchema)
    .output(RetrieveTapeRecoveryPointOutputSchema),
  postXAmzTargetStorageGateway20130630SetLocalConsolePassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
      description:
        "Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password.",
      successDescription: 'Success',
    })
    .input(SetLocalConsolePasswordInputSchema)
    .output(SetLocalConsolePasswordOutputSchema),
  postXAmzTargetStorageGateway20130630SetSMBGuestPassword: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword',
      description:
        'Sets the password for the guest user <code>smbguest</code>. The <code>smbguest</code> user is the user when the authentication method for the file share is set to <code>GuestAccess</code>. This operation only supported for S3 File Gateways',
      successDescription: 'Success',
    })
    .input(SetSMBGuestPasswordInputSchema)
    .output(SetSMBGuestPasswordOutputSchema),
  postXAmzTargetStorageGateway20130630ShutdownGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.ShutdownGateway',
      description:
        "<p>Shuts down a gateway. To specify which gateway to shut down, use the Amazon Resource Name (ARN) of the gateway in the body of your request.</p> <p>The operation shuts down the gateway service component running in the gateway's virtual machine (VM) and not the host VM.</p> <note> <p>If you want to shut down the VM, it is recommended that you first shut down the gateway component in the VM to avoid unpredictable conditions.</p> </note> <p>After the gateway is shutdown, you cannot call any other API except <a>StartGateway</a>, <a>DescribeGatewayInformation</a>, and <a>ListGateways</a>. For more information, see <a>ActivateGateway</a>. Your applications cannot read from or write to the gateway's storage volumes, and there are no snapshots taken.</p> <note> <p>When you make a shutdown request, you will get a <code>200 OK</code> success response immediately. However, it might take some time for the gateway to shut down. You can call the <a>DescribeGatewayInformation</a> API to check the status. For more information, see <a>ActivateGateway</a>.</p> </note> <p>If do not intend to use the gateway again, you must delete the gateway (using <a>DeleteGateway</a>) to no longer pay software charges associated with the gateway.</p>",
      successDescription: 'Success',
    })
    .input(ShutdownGatewayInputSchema)
    .output(ShutdownGatewayOutputSchema),
  postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
      description:
        "<p>Start a test that verifies that the specified gateway is configured for High Availability monitoring in your host environment. This request only initiates the test and that a successful response only indicates that the test was started. It doesn't indicate that the test passed. For the status of the test, invoke the <code>DescribeAvailabilityMonitorTest</code> API.</p> <note> <p>Starting this test will cause your gateway to go offline for a brief period.</p> </note>",
      successDescription: 'Success',
    })
    .input(StartAvailabilityMonitorTestInputSchema)
    .output(StartAvailabilityMonitorTestOutputSchema),
  postXAmzTargetStorageGateway20130630StartGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.StartGateway',
      description:
        "<p>Starts a gateway that you previously shut down (see <a>ShutdownGateway</a>). After the gateway starts, you can then make other API calls, your applications can read from or write to the gateway's storage volumes and you will be able to take snapshot backups.</p> <note> <p>When you make a request, you will get a 200 OK success response immediately. However, it might take some time for the gateway to be ready. You should call <a>DescribeGatewayInformation</a> and check the status before making any additional API calls. For more information, see <a>ActivateGateway</a>.</p> </note> <p>To specify which gateway to start, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
      successDescription: 'Success',
    })
    .input(StartGatewayInputSchema)
    .output(StartGatewayOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
      description:
        '<p>Updates the automatic tape creation policy of a gateway. Use this to update the policy with a new set of automatic tape creation rules. This is only supported for tape gateways.</p> <p>By default, there is no automatic tape creation policy.</p> <note> <p>A gateway can have only one automatic tape creation policy.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateAutomaticTapeCreationPolicyInputSchema)
    .output(UpdateAutomaticTapeCreationPolicyOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit',
      description:
        "<p>Updates the bandwidth rate limits of a gateway. You can update both the upload and download bandwidth rate limit or specify only one of the two. If you don't set a bandwidth rate limit, the existing rate limit remains. This operation is supported only for the stored volume, cached volume, and tape gateway types. To update bandwidth rate limits for S3 file gateways, use <a>UpdateBandwidthRateLimitSchedule</a>.</p> <p>By default, a gateway's bandwidth rate limits are not set. If you don't set any limit, the gateway does not have any limitations on its bandwidth usage and could potentially use the maximum available bandwidth.</p> <p>To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
      successDescription: 'Success',
    })
    .input(UpdateBandwidthRateLimitInputSchema)
    .output(UpdateBandwidthRateLimitOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule',
      description:
        " Updates the bandwidth rate limit schedule for a specified gateway. By default, gateways do not have bandwidth rate limit schedules, which means no bandwidth rate limiting is in effect. Use this to initiate or update a gateway's bandwidth rate limit schedule. This operation is supported only for volume, tape and S3 file gateways. FSx file gateways do not support bandwidth rate limits.",
      successDescription: 'Success',
    })
    .input(UpdateBandwidthRateLimitScheduleInputSchema)
    .output(UpdateBandwidthRateLimitScheduleOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateChapCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials',
      description:
        '<p>Updates the Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target. By default, a gateway does not have CHAP enabled; however, for added security, you might use it. This operation is supported in the volume and tape gateway types.</p> <important> <p>When you update CHAP credentials, all existing connections on the target are closed and initiators must reconnect with the new credentials.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateChapCredentialsInputSchema)
    .output(UpdateChapCredentialsOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateFileSystemAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
      description:
        'Updates a file system association. This operation is only supported in the FSx File Gateways.',
      successDescription: 'Success',
    })
    .input(UpdateFileSystemAssociationInputSchema)
    .output(UpdateFileSystemAssociationOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateGatewayInformation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
      description:
        "<p>Updates a gateway's metadata, which includes the gateway's name and time zone. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p> <note> <p>For gateways activated after September 2, 2015, the gateway's ARN contains the gateway ID rather than the gateway name. However, changing the name of the gateway has no effect on the gateway's ARN.</p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateGatewayInformationInputSchema)
    .output(UpdateGatewayInformationOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow',
      description:
        '<p>Updates the gateway virtual machine (VM) software. The request immediately triggers the software update.</p> <note> <p>When you make this request, you get a <code>200 OK</code> success response immediately. However, it might take some time for the update to complete. You can call <a>DescribeGatewayInformation</a> to verify the gateway is in the <code>STATE_RUNNING</code> state.</p> </note> <important> <p>A software update forces a system restart of your gateway. You can minimize the chance of any disruption to your applications by increasing your iSCSI Initiators\' timeouts. For more information about increasing iSCSI Initiator timeouts for Windows and Linux, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/ConfiguringiSCSIClientInitiatorWindowsClient.html#CustomizeWindowsiSCSISettings">Customizing your Windows iSCSI settings</a> and <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/ConfiguringiSCSIClientInitiatorRedHatClient.html#CustomizeLinuxiSCSISettings">Customizing your Linux iSCSI settings</a>, respectively.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateGatewaySoftwareNowInputSchema)
    .output(UpdateGatewaySoftwareNowOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTime: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
      description:
        "Updates a gateway's weekly maintenance start time information, including day and time of the week. The maintenance time is the time in your gateway's time zone.",
      successDescription: 'Success',
    })
    .input(UpdateMaintenanceStartTimeInputSchema)
    .output(UpdateMaintenanceStartTimeOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateNFSFileShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare',
      description:
        '<p>Updates a Network File System (NFS) file share. This operation is only supported in S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <p>Updates the following file share settings:</p> <ul> <li> <p>Default storage class for your S3 bucket</p> </li> <li> <p>Metadata defaults for your S3 bucket</p> </li> <li> <p>Allowed NFS clients for your file share</p> </li> <li> <p>Squash settings</p> </li> <li> <p>Write status of your file share</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(UpdateNFSFileShareInputSchema)
    .output(UpdateNFSFileShareOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateSMBFileShare: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare',
      description:
        '<p>Updates a Server Message Block (SMB) file share. This operation is only supported for S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <important> <p>File gateways require Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure that Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your file gateway in. If Amazon Web Services STS is not activated in this Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>File gateways don\'t support creating hard or symbolic links on a file share.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateSMBFileShareInputSchema)
    .output(UpdateSMBFileShareOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
      description:
        'Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways.',
      successDescription: 'Success',
    })
    .input(UpdateSMBFileShareVisibilityInputSchema)
    .output(UpdateSMBFileShareVisibilityOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateSMBLocalGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups',
      description:
        'Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
      successDescription: 'Success',
    })
    .input(UpdateSMBLocalGroupsInputSchema)
    .output(UpdateSMBLocalGroupsOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
      description:
        '<p>Updates the SMB security strategy on a file gateway. This action is only supported in file gateways.</p> <note> <p>This API is called Security level in the User Guide.</p> <p>A higher security level can affect performance of the gateway.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateSMBSecurityStrategyInputSchema)
    .output(UpdateSMBSecurityStrategyOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule',
      description:
        '<p>Updates a snapshot schedule configured for a gateway volume. This operation is only supported in the cached volume and stored volume gateway types.</p> <p>The default snapshot schedule for volume is once every 24 hours, starting at the creation time of the volume. You can use this API to change the snapshot schedule configured for the volume.</p> <p>In the request you must identify the gateway volume whose snapshot schedule you want to update, and the schedule information, including when you want the snapshot to begin on a day and the frequency (in hours) of snapshots.</p>',
      successDescription: 'Success',
    })
    .input(UpdateSnapshotScheduleInputSchema)
    .output(UpdateSnapshotScheduleOutputSchema),
  postXAmzTargetStorageGateway20130630UpdateVTLDeviceType: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType',
      description:
        'Updates the type of medium changer in a tape gateway. When you activate a tape gateway, you select a medium changer type for the tape gateway. This operation enables you to select a different type of medium changer after a tape gateway is activated. This operation is only supported in the tape gateway type.',
      successDescription: 'Success',
    })
    .input(UpdateVTLDeviceTypeInputSchema)
    .output(UpdateVTLDeviceTypeOutputSchema),
}
