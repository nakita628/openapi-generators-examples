import { initTRPC } from '@trpc/server'
import { conversationsRouter } from './conversations'
import { feedbackRouter } from './feedback'
import { groupsRouter } from './groups'
import { photosRouter } from './photos'
import { postsRouter } from './posts'
import { storiesRouter } from './stories'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  conversations: conversationsRouter,
  feedback: feedbackRouter,
  groups: groupsRouter,
  photos: photosRouter,
  posts: postsRouter,
  stories: storiesRouter,
  users: usersRouter,
})
