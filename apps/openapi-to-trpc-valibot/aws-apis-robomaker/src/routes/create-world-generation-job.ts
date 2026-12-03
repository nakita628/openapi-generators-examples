import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateWorldGenerationJobResponseSchema,
  FloorplanCountSchema,
  InteriorCountPerFloorplanSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createWorldGenerationJobRouter = t.router({
  postCreateWorldGenerationJob: t.procedure
    .input(
      v.object({
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\-=]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        template: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description(
            'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
          ),
        ),
        worldCount: v.pipe(
          v.partial(
            v.object({
              floorplanCount: v.intersect([
                FloorplanCountSchema,
                v.pipe(v.any(), v.description('The number of unique floorplans.')),
              ]),
              interiorCountPerFloorplan: v.intersect([
                InteriorCountPerFloorplanSchema,
                v.pipe(v.any(), v.description('The number of unique interiors per floorplan.')),
              ]),
            }),
          ),
          v.description(
            '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A map that contains tag keys and tag values that are attached to the world generator job.',
            ),
          ),
        ),
        worldTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A map that contains tag keys and tag values that are attached to the generated worlds.',
            ),
          ),
        ),
      }),
    )
    .output(CreateWorldGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
