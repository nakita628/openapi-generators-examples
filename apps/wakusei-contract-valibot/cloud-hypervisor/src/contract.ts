import { oc } from '@orpc/contract'
import {
  BalloonStatsResponseSchema,
  DeviceConfigSchema,
  DiskConfigSchema,
  FsConfigSchema,
  GenericVhostUserConfigSchema,
  NetConfigSchema,
  PciDeviceInfoSchema,
  PmemConfigSchema,
  ReceiveMigrationDataSchema,
  RestoreConfigSchema,
  SendMigrationDataSchema,
  VdpaConfigSchema,
  VmAddUserDeviceSchema,
  VmConfigSchema,
  VmCoredumpDataSchema,
  VmCountersSchema,
  VmInfoSchema,
  VmRemoveDeviceSchema,
  VmResizeDiskSchema,
  VmResizeSchema,
  VmResizeZoneSchema,
  VmSnapshotConfigSchema,
  VmmPingResponseSchema,
  VsockConfigSchema,
} from './components'

export const contract = {
  getVmmPing: oc
    .route({
      method: 'GET',
      path: '/vmm.ping',
      summary: 'Ping the VMM to check for API server availability',
      successDescription: 'The VMM information',
    })
    .output(VmmPingResponseSchema),
  putVmmShutdown: oc.route({
    method: 'PUT',
    path: '/vmm.shutdown',
    summary: 'Shuts the cloud-hypervisor VMM.',
    successStatus: 204,
    successDescription: 'The VMM successfully shutdown.',
  }),
  getVmInfo: oc
    .route({
      method: 'GET',
      path: '/vm.info',
      summary:
        'Returns general information about the cloud-hypervisor Virtual Machine (VM) instance.',
      successDescription: 'The VM information',
    })
    .output(VmInfoSchema),
  getVmCounters: oc
    .route({
      method: 'GET',
      path: '/vm.counters',
      summary: 'Get counters from the VM',
      successDescription: 'The VM counters',
    })
    .output(VmCountersSchema),
  getVmBalloonStats: oc
    .route({
      method: 'GET',
      path: '/vm.balloon-stats',
      summary: 'Get cached statistics from the virtio-balloon device',
      successDescription: 'Most recently reported virtio-balloon statistics',
    })
    .output(BalloonStatsResponseSchema),
  putVmCreate: oc
    .route({
      method: 'PUT',
      path: '/vm.create',
      summary:
        'Create the cloud-hypervisor Virtual Machine (VM) instance. The instance is not booted, only created.',
      successStatus: 204,
      successDescription: 'The VM instance was successfully created.',
    })
    .input(VmConfigSchema),
  putVmDelete: oc.route({
    method: 'PUT',
    path: '/vm.delete',
    summary: 'Delete the cloud-hypervisor Virtual Machine (VM) instance.',
    successStatus: 204,
    successDescription: 'The VM instance was successfully deleted.',
  }),
  putVmBoot: oc.route({
    method: 'PUT',
    path: '/vm.boot',
    summary: 'Boot the previously created VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully booted.',
  }),
  putVmPause: oc.route({
    method: 'PUT',
    path: '/vm.pause',
    summary: 'Pause a previously booted VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully paused.',
  }),
  putVmResume: oc.route({
    method: 'PUT',
    path: '/vm.resume',
    summary: 'Resume a previously paused VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully resumed.',
  }),
  putVmShutdown: oc.route({
    method: 'PUT',
    path: '/vm.shutdown',
    summary: 'Shut the VM instance down.',
    successStatus: 204,
    successDescription: 'The VM instance successfully shut down.',
  }),
  putVmReboot: oc.route({
    method: 'PUT',
    path: '/vm.reboot',
    summary: 'Reboot the VM instance.',
    successStatus: 204,
    successDescription: 'The VM instance successfully rebooted.',
  }),
  putVmPowerButton: oc.route({
    method: 'PUT',
    path: '/vm.power-button',
    summary: 'Trigger a power button in the VM',
    successStatus: 204,
    successDescription: 'Power button successfully triggered in the VM',
  }),
  putVmResize: oc
    .route({
      method: 'PUT',
      path: '/vm.resize',
      summary: 'Resize the VM',
      successStatus: 204,
      successDescription: 'The VM instance was successfully resized.',
    })
    .input(VmResizeSchema),
  putVmResizeDisk: oc
    .route({
      method: 'PUT',
      path: '/vm.resize-disk',
      summary: 'Resize a disk',
      description: 'Requires a booted VM.',
      successStatus: 204,
      successDescription: 'The disk was successfully resized.',
    })
    .input(VmResizeDiskSchema),
  putVmResizeZone: oc
    .route({
      method: 'PUT',
      path: '/vm.resize-zone',
      summary: 'Resize a memory zone',
      successStatus: 204,
      successDescription: 'The memory zone was successfully resized.',
    })
    .input(VmResizeZoneSchema),
  putVmAddDevice: oc
    .route({
      method: 'PUT',
      path: '/vm.add-device',
      summary: 'Add a new device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(DeviceConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmRemoveDevice: oc
    .route({
      method: 'PUT',
      path: '/vm.remove-device',
      summary: 'Remove a device from the VM',
      successStatus: 204,
      successDescription: 'The device was successfully removed from the VM instance.',
    })
    .input(VmRemoveDeviceSchema),
  putVmAddDisk: oc
    .route({
      method: 'PUT',
      path: '/vm.add-disk',
      summary: 'Add a new disk to the VM',
      successDescription: 'The new disk was successfully added to the VM instance.',
    })
    .input(DiskConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddFs: oc
    .route({
      method: 'PUT',
      path: '/vm.add-fs',
      summary: 'Add a new virtio-fs device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(FsConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddGenericVhostUser: oc
    .route({
      method: 'PUT',
      path: '/vm.add-generic-vhost-user',
      summary: 'Add a new generic vhost-user device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(GenericVhostUserConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddPmem: oc
    .route({
      method: 'PUT',
      path: '/vm.add-pmem',
      summary: 'Add a new pmem device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(PmemConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddNet: oc
    .route({
      method: 'PUT',
      path: '/vm.add-net',
      summary: 'Add a new network device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(NetConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddVsock: oc
    .route({
      method: 'PUT',
      path: '/vm.add-vsock',
      summary: 'Add a new vsock device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(VsockConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddVdpa: oc
    .route({
      method: 'PUT',
      path: '/vm.add-vdpa',
      summary: 'Add a new vDPA device to the VM',
      successDescription: 'The new vDPA device was successfully added to the VM instance.',
    })
    .input(VdpaConfigSchema)
    .output(PciDeviceInfoSchema),
  putVmAddUserDevice: oc
    .route({
      method: 'PUT',
      path: '/vm.add-user-device',
      summary: 'Add a new userspace device to the VM',
      successDescription: 'The new device was successfully added to the VM instance.',
    })
    .input(VmAddUserDeviceSchema)
    .output(PciDeviceInfoSchema),
  putVmSnapshot: oc
    .route({
      method: 'PUT',
      path: '/vm.snapshot',
      summary: 'Returns a VM snapshot.',
      successStatus: 204,
      successDescription: 'The VM instance was successfully snapshotted.',
    })
    .input(VmSnapshotConfigSchema),
  putVmCoredump: oc
    .route({
      method: 'PUT',
      path: '/vm.coredump',
      summary: 'Takes a VM coredump.',
      successStatus: 204,
      successDescription: 'The VM instance was successfully coredumped.',
    })
    .input(VmCoredumpDataSchema),
  putVmNmi: oc.route({
    method: 'PUT',
    path: '/vm.nmi',
    summary: 'Inject an NMI.',
    successStatus: 204,
    successDescription: 'The NMI successfully injected.',
  }),
  putVmRestore: oc
    .route({
      method: 'PUT',
      path: '/vm.restore',
      summary: 'Restore a VM from a snapshot.',
      successStatus: 204,
      successDescription: 'The VM instance was successfully restored.',
    })
    .input(RestoreConfigSchema),
  putVmReceiveMigration: oc
    .route({
      method: 'PUT',
      path: '/vm.receive-migration',
      summary: 'Receive a VM migration from URL',
      successStatus: 204,
      successDescription: 'The VM migration was successfully received.',
    })
    .input(ReceiveMigrationDataSchema),
  putVmSendMigration: oc
    .route({
      method: 'PUT',
      path: '/vm.send-migration',
      summary: 'Send a VM migration to URL',
      successStatus: 204,
      successDescription: 'The VM migration was started. The result is reported through events.',
    })
    .input(SendMigrationDataSchema),
  putVmCancelMigration: oc.route({
    method: 'PUT',
    path: '/vm.cancel-migration',
    summary: 'Cancel an ongoing VM migration',
    description:
      'Requests the cancellation of an ongoing migration on a best effort basis. A successful response only indicates that the request was accepted, not that the migration was actually cancelled: The migration may have progressed too far to be stopped. The actual outcome must be observed externally via the event monitor.\n',
    successStatus: 204,
    successDescription: 'The cancellation request was successfully submitted.',
  }),
}
