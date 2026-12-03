import { initTRPC } from '@trpc/server'
import { BulkLookupRouter } from './bulk-lookup'
import { CountryRouter } from './country'
import { GeoIPRouter } from './geo-ip'
import { IPLookupRouter } from './ip-lookup'
import { badWordsRouter } from './bad-words'

const t = initTRPC.create()

export const appRouter = t.router({
  BulkLookup: BulkLookupRouter,
  Country: CountryRouter,
  GeoIP: GeoIPRouter,
  IPLookup: IPLookupRouter,
  badWords: badWordsRouter,
})
