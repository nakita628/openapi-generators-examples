import { initTRPC } from '@trpc/server'
import { addressesRouter } from './addresses'
import { autocompleteRouter } from './autocomplete'
import { cleanseRouter } from './cleanse'
import { emailsRouter } from './emails'
import { keysRouter } from './keys'
import { phoneNumbersRouter } from './phone-numbers'
import { placesRouter } from './places'
import { postcodesRouter } from './postcodes'
import { udprnRouter } from './udprn'
import { umprnRouter } from './umprn'

const t = initTRPC.create()

export const appRouter = t.router({
  addresses: addressesRouter,
  autocomplete: autocompleteRouter,
  cleanse: cleanseRouter,
  emails: emailsRouter,
  keys: keysRouter,
  phoneNumbers: phoneNumbersRouter,
  places: placesRouter,
  postcodes: postcodesRouter,
  udprn: udprnRouter,
  umprn: umprnRouter,
})
