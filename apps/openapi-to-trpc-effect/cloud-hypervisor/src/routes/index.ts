import { initTRPC } from '@trpc/server'
import { vmmPingRouter } from './vmm-ping'
import { vmmShutdownRouter } from './vmm-shutdown'
import { vmInfoRouter } from './vm-info'
import { vmCountersRouter } from './vm-counters'
import { vmBalloonStatsRouter } from './vm-balloon-stats'
import { vmCreateRouter } from './vm-create'
import { vmDeleteRouter } from './vm-delete'
import { vmBootRouter } from './vm-boot'
import { vmPauseRouter } from './vm-pause'
import { vmResumeRouter } from './vm-resume'
import { vmShutdownRouter } from './vm-shutdown'
import { vmRebootRouter } from './vm-reboot'
import { vmPowerButtonRouter } from './vm-power-button'
import { vmResizeRouter } from './vm-resize'
import { vmResizeDiskRouter } from './vm-resize-disk'
import { vmResizeZoneRouter } from './vm-resize-zone'
import { vmAddDeviceRouter } from './vm-add-device'
import { vmRemoveDeviceRouter } from './vm-remove-device'
import { vmAddDiskRouter } from './vm-add-disk'
import { vmAddFsRouter } from './vm-add-fs'
import { vmAddGenericVhostUserRouter } from './vm-add-generic-vhost-user'
import { vmAddPmemRouter } from './vm-add-pmem'
import { vmAddNetRouter } from './vm-add-net'
import { vmAddVsockRouter } from './vm-add-vsock'
import { vmAddVdpaRouter } from './vm-add-vdpa'
import { vmAddUserDeviceRouter } from './vm-add-user-device'
import { vmSnapshotRouter } from './vm-snapshot'
import { vmCoredumpRouter } from './vm-coredump'
import { vmNmiRouter } from './vm-nmi'
import { vmRestoreRouter } from './vm-restore'
import { vmReceiveMigrationRouter } from './vm-receive-migration'
import { vmSendMigrationRouter } from './vm-send-migration'
import { vmCancelMigrationRouter } from './vm-cancel-migration'

const t = initTRPC.create()

export const appRouter = t.router({
  vmmPing: vmmPingRouter,
  vmmShutdown: vmmShutdownRouter,
  vmInfo: vmInfoRouter,
  vmCounters: vmCountersRouter,
  vmBalloonStats: vmBalloonStatsRouter,
  vmCreate: vmCreateRouter,
  vmDelete: vmDeleteRouter,
  vmBoot: vmBootRouter,
  vmPause: vmPauseRouter,
  vmResume: vmResumeRouter,
  vmShutdown: vmShutdownRouter,
  vmReboot: vmRebootRouter,
  vmPowerButton: vmPowerButtonRouter,
  vmResize: vmResizeRouter,
  vmResizeDisk: vmResizeDiskRouter,
  vmResizeZone: vmResizeZoneRouter,
  vmAddDevice: vmAddDeviceRouter,
  vmRemoveDevice: vmRemoveDeviceRouter,
  vmAddDisk: vmAddDiskRouter,
  vmAddFs: vmAddFsRouter,
  vmAddGenericVhostUser: vmAddGenericVhostUserRouter,
  vmAddPmem: vmAddPmemRouter,
  vmAddNet: vmAddNetRouter,
  vmAddVsock: vmAddVsockRouter,
  vmAddVdpa: vmAddVdpaRouter,
  vmAddUserDevice: vmAddUserDeviceRouter,
  vmSnapshot: vmSnapshotRouter,
  vmCoredump: vmCoredumpRouter,
  vmNmi: vmNmiRouter,
  vmRestore: vmRestoreRouter,
  vmReceiveMigration: vmReceiveMigrationRouter,
  vmSendMigration: vmSendMigrationRouter,
  vmCancelMigration: vmCancelMigrationRouter,
})
