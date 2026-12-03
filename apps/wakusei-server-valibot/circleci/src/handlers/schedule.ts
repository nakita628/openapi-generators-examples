import { os } from '@orpc/server'
import * as v from 'valibot'

export const getScheduleScheduleId = os
  .route({
    method: 'GET',
    path: '/schedule/{schedule-id}',
    tags: ['Schedule'],
    summary:
      'Get a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet a schedule by id.',
    successDescription: 'A schedule object.',
  })
  .input(
    v.object({
      'schedule-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique ID of the schedule.'),
        ),
        timetable: v.pipe(
          v.union([
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-week': v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
              'days-of-month': v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
              ),
              months: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              ),
            }),
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-month': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
              'days-of-week': v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
              ),
              months: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              ),
            }),
          ]),
          v.description('Timetable that specifies when a schedule triggers.'),
        ),
        'updated-at': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the pipeline was last updated.'),
        ),
        name: v.pipe(v.string(), v.description('Name of the schedule.')),
        'created-at': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the pipeline was created.'),
        ),
        'project-slug': v.pipe(
          v.string(),
          v.description('The project-slug for the schedule'),
          v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
          v.description(
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          ),
          v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
        ),
        actor: v.pipe(
          v.object({
            avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the user.'),
            ),
            login: v.pipe(
              v.string(),
              v.description('The login information for the user on the VCS.'),
            ),
            name: v.pipe(v.string(), v.description('The name of the user.')),
          }),
          v.description('The attribution actor who will run the scheduled pipeline.'),
        ),
        description: v.pipe(v.string(), v.description('Description of the schedule.')),
      }),
      v.description('A schedule response'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScheduleScheduleId = os
  .route({
    method: 'DELETE',
    path: '/schedule/{schedule-id}',
    tags: ['Schedule'],
    summary: 'Delete a schedule',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDeletes a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
    successDescription: 'A confirmation message.',
  })
  .input(
    v.object({
      'schedule-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
      v.description('message response'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScheduleScheduleId = os
  .route({
    method: 'PATCH',
    path: '/schedule/{schedule-id}',
    tags: ['Schedule'],
    summary: 'Update a schedule',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdates a schedule and returns the updated schedule. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. To update schedule triggers for GitHub App pipeline definitions, use the [Update trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/updateTrigger) endpoint.',
    successDescription: 'A schedule object.',
  })
  .input(
    v.object({
      'schedule-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('Description of the schedule.'))),
      name: v.optional(v.pipe(v.string(), v.description('Name of the schedule.'))),
      timetable: v.optional(
        v.pipe(
          v.partial(
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-week': v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
              'days-of-month': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
              months: v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
                      'MAR',
                      'NOV',
                      'DEC',
                      'JUN',
                      'MAY',
                      'OCT',
                      'FEB',
                      'APR',
                      'SEP',
                      'AUG',
                      'JAN',
                      'JUL',
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            }),
          ),
          v.description('Timetable that specifies when a schedule triggers.'),
        ),
      ),
      'attribution-actor': v.optional(
        v.pipe(
          v.picklist(['current', 'system']),
          v.description('The attribution-actor of the scheduled pipeline.'),
          v.metadata({ examples: ['current'] }),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
          v.description(
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          ),
          v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique ID of the schedule.'),
        ),
        timetable: v.pipe(
          v.union([
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-week': v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
              'days-of-month': v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
              ),
              months: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              ),
            }),
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-month': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
              'days-of-week': v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
              ),
              months: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              ),
            }),
          ]),
          v.description('Timetable that specifies when a schedule triggers.'),
        ),
        'updated-at': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the pipeline was last updated.'),
        ),
        name: v.pipe(v.string(), v.description('Name of the schedule.')),
        'created-at': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the pipeline was created.'),
        ),
        'project-slug': v.pipe(
          v.string(),
          v.description('The project-slug for the schedule'),
          v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
          v.description(
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          ),
          v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
        ),
        actor: v.pipe(
          v.object({
            avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the user.'),
            ),
            login: v.pipe(
              v.string(),
              v.description('The login information for the user on the VCS.'),
            ),
            name: v.pipe(v.string(), v.description('The name of the user.')),
          }),
          v.description('The attribution actor who will run the scheduled pipeline.'),
        ),
        description: v.pipe(v.string(), v.description('Description of the schedule.')),
      }),
      v.description('A schedule response'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
