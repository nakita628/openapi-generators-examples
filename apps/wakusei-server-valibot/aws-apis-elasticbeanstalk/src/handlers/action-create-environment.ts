import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConfigurationOptionSettingSchema,
  OptionSpecificationSchema,
  StringSchema,
  TagSchema,
} from '../components'

export const getActionCreateEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=CreateEnvironment',
    description:
      'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
      Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      CNAMEPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63))),
      Tier: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              Type: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              Version: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes the properties of an environment tier'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
        ),
      ),
      VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      SolutionStackName: v.optional(v.string()),
      PlatformArn: v.optional(v.string()),
      OptionSettings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ConfigurationOptionSettingSchema),
        ),
      ),
      OptionsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OptionSpecificationSchema),
        ),
      ),
      OperationsRole: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
      Action: v.literal('CreateEnvironment'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateEnvironment = os
  .route({
    method: 'POST',
    path: '/#Action=CreateEnvironment',
    description:
      'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateEnvironment'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
