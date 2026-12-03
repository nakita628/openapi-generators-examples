import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const trackingFieldsRouter = t.router({
  getTrackingFields: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            total_records: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of all records available across pages'),
            ),
            tracking_fields: v.pipe(
              v.array(
                v.intersect([
                  v.partial(
                    v.object({ id: v.pipe(v.string(), v.description('ID of Tracking Field')) }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        field: v.pipe(
                          v.string(),
                          v.description('Label/ Name for the tracking field.'),
                        ),
                        recommended_values: v.pipe(
                          v.array(v.string()),
                          v.description('Array of recommended values'),
                        ),
                        required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                        visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                      }),
                    ),
                    v.description('Tracking Field'),
                  ),
                ]),
              ),
              v.description('Array of Tracking Fields'),
            ),
          }),
        ),
        v.description('Tracking Field List'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingFields: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    )
    .output(
      v.intersect([
        v.partial(v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) })),
        v.pipe(
          v.partial(
            v.object({
              field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
              recommended_values: v.pipe(
                v.array(v.string()),
                v.description('Array of recommended values'),
              ),
              required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
              visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
            }),
          ),
          v.description('Tracking Field'),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingFieldsFieldId: t.procedure
    .input(v.object({ fieldId: v.string() }))
    .output(
      v.intersect([
        v.partial(v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) })),
        v.pipe(
          v.partial(
            v.object({
              field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
              recommended_values: v.pipe(
                v.array(v.string()),
                v.description('Array of recommended values'),
              ),
              required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
              visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
            }),
          ),
          v.description('Tracking Field'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingFieldsFieldId: t.procedure.input(v.object({ fieldId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTrackingFieldsFieldId: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        field: v.optional(v.pipe(v.string(), v.description('Label/ Name for the tracking field.'))),
        recommended_values: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of recommended values')),
        ),
        required: v.optional(v.pipe(v.boolean(), v.description('Tracking Field Required'))),
        visible: v.optional(v.pipe(v.boolean(), v.description('Tracking Field Visible'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
