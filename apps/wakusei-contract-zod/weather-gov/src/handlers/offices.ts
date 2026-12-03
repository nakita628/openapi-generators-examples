import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOfficesOfficeId = os.getOfficesOfficeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOfficesOfficeIdBriefing = os.getOfficesOfficeIdBriefing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOfficesOfficeIdBriefingDownloadLatest =
  os.getOfficesOfficeIdBriefingDownloadLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOfficesOfficeIdBriefingDownloadBriefingId =
  os.getOfficesOfficeIdBriefingDownloadBriefingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOfficesOfficeIdHeadlinesHeadlineId =
  os.getOfficesOfficeIdHeadlinesHeadlineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOfficesOfficeIdHeadlines = os.getOfficesOfficeIdHeadlines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOfficesOfficeIdWeatherstories = os.getOfficesOfficeIdWeatherstories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOfficesOfficeIdWeatherstoriesDownloadImageId =
  os.getOfficesOfficeIdWeatherstoriesDownloadImageId.handler(async ({ input }) => { throw new Error('Not implemented') })
