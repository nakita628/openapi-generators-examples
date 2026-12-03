import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { _1Router } from './1'
import { waitForApiKeyRouter } from './wait-for-api-key'
import { waitForTaskRouter } from './wait-for-task'
import { waitForAppTaskRouter } from './wait-for-app-task'
import { browseObjectsRouter } from './browse-objects'
import { generateSecuredApiKeyRouter } from './generate-secured-api-key'
import { accountCopyIndexRouter } from './account-copy-index'
import { replaceAllObjectsRouter } from './replace-all-objects'
import { replaceAllObjectsWithTransformationRouter } from './replace-all-objects-with-transformation'
import { chunkedBatchRouter } from './chunked-batch'
import { saveObjectsRouter } from './save-objects'
import { saveObjectsWithTransformationRouter } from './save-objects-with-transformation'
import { deleteObjectsRouter } from './delete-objects'
import { partialUpdateObjectsRouter } from './partial-update-objects'
import { partialUpdateObjectsWithTransformationRouter } from './partial-update-objects-with-transformation'
import { indexExistsRouter } from './index-exists'
import { setClientApiKeyRouter } from './set-client-api-key'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  _1: _1Router,
  waitForApiKey: waitForApiKeyRouter,
  waitForTask: waitForTaskRouter,
  waitForAppTask: waitForAppTaskRouter,
  browseObjects: browseObjectsRouter,
  generateSecuredApiKey: generateSecuredApiKeyRouter,
  accountCopyIndex: accountCopyIndexRouter,
  replaceAllObjects: replaceAllObjectsRouter,
  replaceAllObjectsWithTransformation: replaceAllObjectsWithTransformationRouter,
  chunkedBatch: chunkedBatchRouter,
  saveObjects: saveObjectsRouter,
  saveObjectsWithTransformation: saveObjectsWithTransformationRouter,
  deleteObjects: deleteObjectsRouter,
  partialUpdateObjects: partialUpdateObjectsRouter,
  partialUpdateObjectsWithTransformation: partialUpdateObjectsWithTransformationRouter,
  indexExists: indexExistsRouter,
  setClientApiKey: setClientApiKeyRouter,
})
