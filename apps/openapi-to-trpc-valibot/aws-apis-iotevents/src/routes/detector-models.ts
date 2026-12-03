import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDetectorModelResponseSchema,
  DeleteDetectorModelResponseSchema,
  DescribeDetectorModelResponseSchema,
  ListDetectorModelVersionsResponseSchema,
  ListDetectorModelsResponseSchema,
  StateNameSchema,
  StatesSchema,
  TagSchema,
  UpdateDetectorModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const detectorModelsRouter = t.router({
  getDetectorModels: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListDetectorModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorModels: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the detector model.'),
        ),
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
        detectorModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the detector model.'),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
            ),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the detector model.'),
          ),
        ),
        evaluationMethod: v.optional(
          v.pipe(
            v.picklist(['BATCH', 'SERIAL']),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ),
      }),
    )
    .output(CreateDetectorModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorModelsDetectorModelName: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        version: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
      }),
    )
    .output(DescribeDetectorModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorModelsDetectorModelName: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        detectorModelDefinition: v.pipe(
          v.partial(
            v.object({
              states: v.intersect([
                StatesSchema,
                v.pipe(v.any(), v.description('Information about the states of the detector.')),
              ]),
              initialStateName: v.intersect([
                StateNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The state that is entered at the creation of each detector (instance).',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information that defines how a detector operates.'),
        ),
        detectorModelDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('A brief description of the detector model.'),
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        ),
        evaluationMethod: v.optional(
          v.pipe(
            v.picklist(['BATCH', 'SERIAL']),
            v.description(
              'Information about the order in which events are evaluated and how actions are executed. ',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDetectorModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorModelsDetectorModelName: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteDetectorModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorModelsDetectorModelNameVersions: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListDetectorModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
