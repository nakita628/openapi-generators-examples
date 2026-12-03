import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      v.intersect([
        v.intersect([
          v.object({
            organization_id: v.pipe(
              v.string(),
              v.description('Unique identifier for the organization'),
              v.metadata({ examples: ['5fa2b8c123456789abcdef01'] }),
            ),
            user_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier for the user'),
              v.metadata({ examples: [1234567] }),
            ),
            enterprise: v.pipe(
              v.boolean(),
              v.description('Indicates if the account has enterprise features'),
              v.metadata({ examples: [false] }),
            ),
            companyName: v.pipe(
              v.string(),
              v.description('Name of the company'),
              v.metadata({ examples: ['Acme Marketing Corp'] }),
            ),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Login Email'),
              v.metadata({ examples: ['michael.davis@example.com'] }),
            ),
            firstName: v.pipe(
              v.string(),
              v.description('First Name'),
              v.metadata({ examples: ['Michael'] }),
            ),
            lastName: v.pipe(
              v.string(),
              v.description('Last Name'),
              v.metadata({ examples: ['Davis'] }),
            ),
          }),
          v.partial(
            v.object({
              address: v.pipe(
                v.object({
                  city: v.pipe(
                    v.string(),
                    v.description('City information'),
                    v.metadata({ examples: ['New York'] }),
                  ),
                  country: v.pipe(
                    v.string(),
                    v.description('Country information'),
                    v.metadata({ examples: ['United States'] }),
                  ),
                  street: v.pipe(
                    v.string(),
                    v.description('Street information'),
                    v.metadata({ examples: ['456 Business Ave'] }),
                  ),
                  zipCode: v.pipe(
                    v.string(),
                    v.description('Zip Code information'),
                    v.metadata({ examples: ['10001'] }),
                  ),
                }),
                v.description('Address informations'),
              ),
            }),
          ),
        ]),
        v.object({
          marketingAutomation: v.optional(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
                ),
                v.metadata({ examples: [false] }),
              ),
              key: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Marketing Automation Tracker ID'),
                  v.metadata({ examples: ['ma8k2x9v4h7p3d6f1c5e8b2a'] }),
                ),
              ),
            }),
          ),
          plan: v.pipe(
            v.array(
              v.object({
                credits: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Remaining credits of the user'),
                  v.metadata({ examples: [250] }),
                ),
                creditsType: v.pipe(
                  v.literal('sendLimit'),
                  v.description(
                    'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
                  ),
                  v.metadata({ examples: ['sendLimit'] }),
                ),
                endDate: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Date of the period from which the plan will end\n(Unix timestamp format)',
                    ),
                    v.metadata({ examples: ['1753826567'] }),
                  ),
                ),
                startDate: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Date of the period from which the plan will start\n(Unix timestamp format)',
                    ),
                    v.metadata({ examples: ['1751234567'] }),
                  ),
                ),
                type: v.pipe(
                  v.picklist(['payAsYouGo', 'free', 'subscription', 'sms']),
                  v.description('Displays the plan type of the user'),
                  v.metadata({ examples: ['subscription'] }),
                ),
              }),
            ),
            v.description('Information about your plans and credits'),
          ),
          planVerticals: v.optional(
            v.pipe(
              v.array(
                v.object({
                  planCategory: v.pipe(
                    v.picklist(['Marketing', 'Chat', 'CRM']),
                    v.description('Category of the plan'),
                    v.metadata({ examples: ['Marketing'] }),
                  ),
                  planType: v.pipe(
                    v.string(),
                    v.description('Type of plan within the category'),
                    v.metadata({ examples: ['free'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the plan'),
                    v.metadata({ examples: ['Free'] }),
                  ),
                  status: v.pipe(
                    v.picklist(['active', 'inactive']),
                    v.description('Current status of the plan'),
                    v.metadata({ examples: ['active'] }),
                  ),
                  startDate: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Plan start date (Unix timestamp)'),
                      v.metadata({ examples: ['1751234567'] }),
                    ),
                  ),
                  endDate: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Plan end date (Unix timestamp)'),
                      v.metadata({ examples: ['1753826567'] }),
                    ),
                  ),
                  users: v.optional(
                    v.pipe(
                      v.object({
                        purchasedSeats: v.pipe(
                          v.string(),
                          v.description('Number of purchased user seats'),
                          v.metadata({ examples: ['1'] }),
                        ),
                        usedSeats: v.pipe(
                          v.string(),
                          v.description('Number of used user seats'),
                          v.metadata({ examples: ['1'] }),
                        ),
                      }),
                      v.description('User seat information for the plan'),
                    ),
                  ),
                  credits: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                      ),
                      v.metadata({ examples: ['250'] }),
                    ),
                  ),
                }),
              ),
              v.description('Detailed information about different plan categories'),
            ),
          ),
          relay: v.pipe(
            v.object({
              data: v.pipe(
                v.object({
                  port: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Port used for SMTP Relay'),
                    v.metadata({ examples: [587] }),
                  ),
                  relay: v.pipe(
                    v.string(),
                    v.description('URL of the SMTP Relay'),
                    v.metadata({ examples: ['smtp-relay.brevo.com'] }),
                  ),
                  userName: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email to use as login on transactional platform'),
                    v.metadata({ examples: ['michael.davis@example.com'] }),
                  ),
                }),
                v.description('Data regarding the transactional email account'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('Information about your transactional email account'),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
