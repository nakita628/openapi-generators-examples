import { initTRPC } from '@trpc/server'
import { messagesRouter } from './messages'
import { pipelinesRouter } from './pipelines'
import { channelsRouter } from './channels'
import { datasetsRouter } from './datasets'
import { datastoresRouter } from './datastores'
import { loggingRouter } from './logging'
import { tagsResourceArnRouter } from './tags-resource-arn'
import { pipelineactivitiesRouter } from './pipelineactivities'
import { tagsResourceArnTagKeysRouter } from './tags-resource-arn-tag-keys'

const t = initTRPC.create()

export const appRouter = t.router({
  messages: messagesRouter,
  pipelines: pipelinesRouter,
  channels: channelsRouter,
  datasets: datasetsRouter,
  datastores: datastoresRouter,
  logging: loggingRouter,
  tagsResourceArn: tagsResourceArnRouter,
  pipelineactivities: pipelineactivitiesRouter,
  tagsResourceArnTagKeys: tagsResourceArnTagKeysRouter,
})
