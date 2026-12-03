import { initTRPC } from '@trpc/server'
import { alarmModelsRouter } from './alarm-models'
import { detectorModelsRouter } from './detector-models'
import { inputsRouter } from './inputs'
import { analysisRouter } from './analysis'
import { loggingRouter } from './logging'
import { inputRoutingsRouter } from './input-routings'
import { tagsResourceArnRouter } from './tags-resource-arn'
import { tagsResourceArnTagKeysRouter } from './tags-resource-arn-tag-keys'

const t = initTRPC.create()

export const appRouter = t.router({
  alarmModels: alarmModelsRouter,
  detectorModels: detectorModelsRouter,
  inputs: inputsRouter,
  analysis: analysisRouter,
  logging: loggingRouter,
  inputRoutings: inputRoutingsRouter,
  tagsResourceArn: tagsResourceArnRouter,
  tagsResourceArnTagKeys: tagsResourceArnTagKeysRouter,
})
