import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDrives = os.getDrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDrives = os.postDrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDrivesDriveId = os.getDrivesDriveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDrivesDriveId = os.deleteDrivesDriveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDrivesDriveId = os.patchDrivesDriveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDrivesDriveIdHide = os.postDrivesDriveIdHide.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDrivesDriveIdUnhide = os.postDrivesDriveIdUnhide.handler(async ({ input }) => { throw new Error('Not implemented') })
