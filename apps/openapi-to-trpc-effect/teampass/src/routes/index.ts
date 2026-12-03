import { initTRPC } from '@trpc/server'
import { authorizeRouter } from './authorize'
import { authorizeTokenRouter } from './authorize-token'
import { authRouter } from './auth'
import { itemRouter } from './item'
import { folderRouter } from './folder'
import { userRouter } from './user'
import { miscRouter } from './misc'
import { webauthnRouter } from './webauthn'
import { offlineVaultRouter } from './offline-vault'
import { secureSendRouter } from './secure-send'
import { openapiJsonRouter } from './openapi-json'
import { devicePairingRouter } from './device-pairing'

const t = initTRPC.create()

export const appRouter = t.router({
  authorize: authorizeRouter,
  authorizeToken: authorizeTokenRouter,
  auth: authRouter,
  item: itemRouter,
  folder: folderRouter,
  user: userRouter,
  misc: miscRouter,
  webauthn: webauthnRouter,
  offlineVault: offlineVaultRouter,
  secureSend: secureSendRouter,
  openapiJson: openapiJsonRouter,
  devicePairing: devicePairingRouter,
})
