import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            ...Schema.Struct({
              organization_id: Schema.String.annotate({
                description: 'Unique identifier for the organization',
                jsonSchemaExamples: ['5fa2b8c123456789abcdef01'],
              }),
              user_id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Unique identifier for the user',
                jsonSchemaExamples: [1234567],
              }),
              enterprise: Schema.Boolean.annotate({
                description: 'Indicates if the account has enterprise features',
                jsonSchemaExamples: [false],
              }),
              companyName: Schema.String.annotate({
                description: 'Name of the company',
                jsonSchemaExamples: ['Acme Marketing Corp'],
              }),
              email: Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Login Email',
                jsonSchemaExamples: ['michael.davis@example.com'],
              }),
              firstName: Schema.String.annotate({
                description: 'First Name',
                jsonSchemaExamples: ['Michael'],
              }),
              lastName: Schema.String.annotate({
                description: 'Last Name',
                jsonSchemaExamples: ['Davis'],
              }),
            }).fields,
            ...Schema.Struct({
              address: Schema.optionalKey(
                Schema.Struct({
                  city: Schema.String.annotate({
                    description: 'City information',
                    jsonSchemaExamples: ['New York'],
                  }),
                  country: Schema.String.annotate({
                    description: 'Country information',
                    jsonSchemaExamples: ['United States'],
                  }),
                  street: Schema.String.annotate({
                    description: 'Street information',
                    jsonSchemaExamples: ['456 Business Ave'],
                  }),
                  zipCode: Schema.String.annotate({
                    description: 'Zip Code information',
                    jsonSchemaExamples: ['10001'],
                  }),
                }).annotate({ description: 'Address informations' }),
              ),
            }).fields,
          }).fields,
          ...Schema.Struct({
            marketingAutomation: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.Boolean.annotate({
                  description:
                    'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
                  jsonSchemaExamples: [false],
                }),
                key: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Marketing Automation Tracker ID',
                    jsonSchemaExamples: ['ma8k2x9v4h7p3d6f1c5e8b2a'],
                  }),
                ),
              }),
            ),
            plan: Schema.Array(
              Schema.Struct({
                credits: Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description: 'Remaining credits of the user',
                  jsonSchemaExamples: [250],
                }),
                creditsType: Schema.Literal('sendLimit').annotate({
                  description:
                    'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
                  jsonSchemaExamples: ['sendLimit'],
                }),
                endDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Date of the period from which the plan will end\n(Unix timestamp format)',
                    jsonSchemaExamples: ['1753826567'],
                  }),
                ),
                startDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Date of the period from which the plan will start\n(Unix timestamp format)',
                    jsonSchemaExamples: ['1751234567'],
                  }),
                ),
                type: Schema.Literals(['payAsYouGo', 'free', 'subscription', 'sms']).annotate({
                  description: 'Displays the plan type of the user',
                  jsonSchemaExamples: ['subscription'],
                }),
              }),
            ).annotate({ description: 'Information about your plans and credits' }),
            planVerticals: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  planCategory: Schema.Literals(['Marketing', 'Chat', 'CRM']).annotate({
                    description: 'Category of the plan',
                    jsonSchemaExamples: ['Marketing'],
                  }),
                  planType: Schema.String.annotate({
                    description: 'Type of plan within the category',
                    jsonSchemaExamples: ['free'],
                  }),
                  name: Schema.String.annotate({
                    description: 'Name of the plan',
                    jsonSchemaExamples: ['Free'],
                  }),
                  status: Schema.Literals(['active', 'inactive']).annotate({
                    description: 'Current status of the plan',
                    jsonSchemaExamples: ['active'],
                  }),
                  startDate: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Plan start date (Unix timestamp)',
                      jsonSchemaExamples: ['1751234567'],
                    }),
                  ),
                  endDate: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Plan end date (Unix timestamp)',
                      jsonSchemaExamples: ['1753826567'],
                    }),
                  ),
                  users: Schema.optionalKey(
                    Schema.Struct({
                      purchasedSeats: Schema.String.annotate({
                        description: 'Number of purchased user seats',
                        jsonSchemaExamples: ['1'],
                      }),
                      usedSeats: Schema.String.annotate({
                        description: 'Number of used user seats',
                        jsonSchemaExamples: ['1'],
                      }),
                    }).annotate({ description: 'User seat information for the plan' }),
                  ),
                  credits: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                      jsonSchemaExamples: ['250'],
                    }),
                  ),
                }),
              ).annotate({ description: 'Detailed information about different plan categories' }),
            ),
            relay: Schema.Struct({
              data: Schema.Struct({
                port: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Port used for SMTP Relay',
                  jsonSchemaExamples: [587],
                }),
                relay: Schema.String.annotate({
                  description: 'URL of the SMTP Relay',
                  jsonSchemaExamples: ['smtp-relay.brevo.com'],
                }),
                userName: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email to use as login on transactional platform',
                  jsonSchemaExamples: ['michael.davis@example.com'],
                }),
              }).annotate({ description: 'Data regarding the transactional email account' }),
              enabled: Schema.Boolean.annotate({
                description:
                  'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
                jsonSchemaExamples: [true],
              }),
            }).annotate({ description: 'Information about your transactional email account' }),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
