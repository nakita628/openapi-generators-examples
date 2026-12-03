import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { tagsRouter } from './tags'
import { v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdRouter } from './v1-x-amzn-dataexchange-asset-id-x-amzn-dataexchange-data-set-id-x-amzn-dataexchange-revision-id'

const t = initTRPC.create()

export const appRouter = t.router({
  v1: v1Router,
  tags: tagsRouter,
  v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId:
    v1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionIdRouter,
})
