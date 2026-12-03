import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCount =
  os.postSnapshotsCompletionSnapshotIdXAmzChangedBlocksCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsSnapshotIdBlocksBlockIndexBlockToken =
  os.getSnapshotsSnapshotIdBlocksBlockIndexBlockToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsSecondSnapshotIdChangedblocks =
  os.getSnapshotsSecondSnapshotIdChangedblocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnapshotsSnapshotIdBlocks = os.getSnapshotsSnapshotIdBlocks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithm =
  os.putSnapshotsSnapshotIdBlocksBlockIndexXAmzDataLengthXAmzChecksumXAmzChecksumAlgorithm.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSnapshots = os.postSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
