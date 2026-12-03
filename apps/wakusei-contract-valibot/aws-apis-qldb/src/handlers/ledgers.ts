import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLedgersNameJournalKinesisStreamsStreamId =
  os.getLedgersNameJournalKinesisStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLedgersNameJournalKinesisStreamsStreamId =
  os.deleteLedgersNameJournalKinesisStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgers = os.getLedgers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLedgers = os.postLedgers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgersName = os.getLedgersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLedgersName = os.deleteLedgersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLedgersName = os.patchLedgersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgersNameJournalS3ExportsExportId =
  os.getLedgersNameJournalS3ExportsExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgersNameJournalS3Exports = os.getLedgersNameJournalS3Exports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLedgersNameJournalS3Exports = os.postLedgersNameJournalS3Exports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLedgersNameBlock = os.postLedgersNameBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLedgersNameDigest = os.postLedgersNameDigest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLedgersNameRevision = os.postLedgersNameRevision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLedgersNameJournalKinesisStreams = os.getLedgersNameJournalKinesisStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLedgersNameJournalKinesisStreams = os.postLedgersNameJournalKinesisStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchLedgersNamePermissionsMode = os.patchLedgersNamePermissionsMode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
