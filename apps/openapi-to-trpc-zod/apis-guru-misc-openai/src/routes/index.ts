import { initTRPC } from '@trpc/server'
import { answersRouter } from './answers'
import { audioRouter } from './audio'
import { chatRouter } from './chat'
import { classificationsRouter } from './classifications'
import { completionsRouter } from './completions'
import { editsRouter } from './edits'
import { embeddingsRouter } from './embeddings'
import { enginesRouter } from './engines'
import { filesRouter } from './files'
import { fineTunesRouter } from './fine-tunes'
import { imagesRouter } from './images'
import { modelsRouter } from './models'
import { moderationsRouter } from './moderations'

const t = initTRPC.create()

export const appRouter = t.router({
  answers: answersRouter,
  audio: audioRouter,
  chat: chatRouter,
  classifications: classificationsRouter,
  completions: completionsRouter,
  edits: editsRouter,
  embeddings: embeddingsRouter,
  engines: enginesRouter,
  files: filesRouter,
  fineTunes: fineTunesRouter,
  images: imagesRouter,
  models: modelsRouter,
  moderations: moderationsRouter,
})
