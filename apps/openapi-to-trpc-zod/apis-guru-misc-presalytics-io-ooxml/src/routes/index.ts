import { initTRPC } from '@trpc/server'
import { ChartsRouter } from './charts'
import { ConnectionShapesRouter } from './connection-shapes'
import { DocumentsRouter } from './documents'
import { GroupsRouter } from './groups'
import { ImagesRouter } from './images'
import { ShapeTreesRouter } from './shape-trees'
import { ShapesRouter } from './shapes'
import { SharedRouter } from './shared'
import { SlidesRouter } from './slides'
import { SmartArtsRouter } from './smart-arts'
import { TablesRouter } from './tables'
import { ThemesRouter } from './themes'

const t = initTRPC.create()

export const appRouter = t.router({
  Charts: ChartsRouter,
  ConnectionShapes: ConnectionShapesRouter,
  Documents: DocumentsRouter,
  Groups: GroupsRouter,
  Images: ImagesRouter,
  ShapeTrees: ShapeTreesRouter,
  Shapes: ShapesRouter,
  Shared: SharedRouter,
  Slides: SlidesRouter,
  SmartArts: SmartArtsRouter,
  Tables: TablesRouter,
  Themes: ThemesRouter,
})
