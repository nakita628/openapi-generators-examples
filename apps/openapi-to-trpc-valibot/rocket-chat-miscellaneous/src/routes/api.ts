import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContactSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmailInboxList: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          sort: v.any(),
          count: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          emailInboxes: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                active: v.boolean(),
                name: v.string(),
                email: v.string(),
                description: v.string(),
                senderInfo: v.string(),
                department: v.string(),
                smtp: v.partial(
                  v.object({
                    server: v.string(),
                    port: v.pipe(v.number(), v.integer()),
                    username: v.string(),
                    password: v.string(),
                    secure: v.boolean(),
                  }),
                ),
                imap: v.partial(
                  v.object({
                    server: v.string(),
                    port: v.pipe(v.number(), v.integer()),
                    username: v.string(),
                    password: v.string(),
                    secure: v.boolean(),
                  }),
                ),
                _createdAt: v.string(),
                _updatedAt: v.string(),
                _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailInbox: t.procedure
    .input(
      v.object({
        _id: v.optional(v.pipe(v.string(), v.description('Email Id'))),
        name: v.pipe(v.string(), v.description('The name you wish to set for your email.')),
        email: v.pipe(v.string(), v.description('The email to be used')),
        active: v.pipe(v.boolean(), v.description('Set whether or not the email is active.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description for this entry.')),
        ),
        senderInfo: v.optional(
          v.pipe(v.string(), v.description('Sender info to be attached on outgoing emails.')),
        ),
        department: v.optional(
          v.pipe(v.string(), v.description('The department to which the email will be available.')),
        ),
        smtp: v.pipe(
          v.partial(
            v.object({
              password: v.string(),
              port: v.pipe(v.number(), v.integer()),
              secure: v.boolean(),
              server: v.string(),
              username: v.string(),
            }),
          ),
          v.description('An object with your SMTP credentials to be used for outgoing emails.'),
        ),
        imap: v.pipe(
          v.partial(
            v.object({
              password: v.string(),
              port: v.pipe(v.number(), v.integer()),
              secure: v.boolean(),
              server: v.string(),
              username: v.string(),
            }),
          ),
          v.description('An object having your IMAP credentials to be used for incomming emails.'),
        ),
      }),
    )
    .output(v.partial(v.object({ _id: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmailInboxId: t.procedure
    .input(v.object({ _id: v.string() }))
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          active: v.boolean(),
          name: v.string(),
          email: v.string(),
          description: v.string(),
          senderInfo: v.string(),
          department: v.string(),
          smtp: v.partial(
            v.object({
              server: v.string(),
              port: v.pipe(v.number(), v.integer()),
              username: v.string(),
              password: v.string(),
              secure: v.boolean(),
            }),
          ),
          imap: v.partial(
            v.object({
              server: v.string(),
              port: v.pipe(v.number(), v.integer()),
              username: v.string(),
              password: v.string(),
              secure: v.boolean(),
            }),
          ),
          _createdAt: v.string(),
          _updatedAt: v.string(),
          _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmailInboxId: t.procedure
    .input(v.object({ _id: v.string() }))
    .output(v.partial(v.object({ _id: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmailInboxSearch: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.partial(
        v.object({
          emailInbox: v.partial(
            v.object({
              _id: v.string(),
              active: v.boolean(),
              name: v.string(),
              email: v.string(),
              description: v.string(),
              senderInfo: v.string(),
              department: v.string(),
              smtp: v.partial(
                v.object({
                  server: v.string(),
                  port: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  password: v.string(),
                  secure: v.boolean(),
                }),
              ),
              imap: v.partial(
                v.object({
                  server: v.string(),
                  port: v.pipe(v.number(), v.integer()),
                  username: v.string(),
                  password: v.string(),
                  secure: v.boolean(),
                }),
              ),
              _createdAt: v.string(),
              _updatedAt: v.string(),
              _createdBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailInboxSendTestId: t.procedure
    .input(v.object({ _id: v.string() }))
    .output(v.partial(v.object({ _id: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ShieldSvg: t.procedure
    .input(
      v.object({
        type: v.optional(v.string()),
        icon: v.optional(v.string()),
        channel: v.string(),
        name: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spotlight: t.procedure
    .input(
      v.object({
        query: v.string(),
        usernames: v.optional(v.string()),
        type: v.optional(v.string()),
        rid: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          users: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                username: v.string(),
                status: v.string(),
                avatarETag: v.string(),
              }),
            ),
          ),
          rooms: v.array(v.object({})),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SmtpCheck: t.procedure
    .output(v.partial(v.object({ isSMTPConfigured: v.boolean(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Fingerprint: t.procedure
    .input(
      v.object({
        setDeploymentAs: v.pipe(
          v.string(),
          v.description(
            'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
          ),
          v.metadata({ examples: ['new-workspace'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LicensesInfo: t.procedure
    .output(
      v.partial(
        v.object({
          license: v.partial(
            v.object({
              license: v.partial(
                v.object({
                  version: v.string(),
                  information: v.partial(
                    v.object({
                      id: v.string(),
                      autoRenew: v.boolean(),
                      createdAt: v.string(),
                      visualExpiration: v.string(),
                      notifyAdminsAt: v.string(),
                      notifyUsersAt: v.string(),
                      trial: v.boolean(),
                      cancellable: v.boolean(),
                      offline: v.boolean(),
                      grantedBy: v.partial(v.object({})),
                      grantedTo: v.partial(v.object({})),
                      tags: v.array(v.partial(v.object({ name: v.string(), color: v.string() }))),
                    }),
                  ),
                  validation: v.partial(
                    v.object({
                      serverUrls: v.array(
                        v.partial(v.object({ value: v.string(), type: v.string() })),
                      ),
                      cloudWorkspaceId: v.string(),
                      serverUniqueId: v.string(),
                      validPeriods: v.array(
                        v.partial(
                          v.object({ validUntil: v.string(), invalidBehavior: v.string() }),
                        ),
                      ),
                      legalTextAgreement: v.partial(
                        v.object({ type: v.string(), acceptedVia: v.string() }),
                      ),
                      statisticsReport: v.partial(
                        v.object({
                          required: v.boolean(),
                          allowedStaleInDays: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    }),
                  ),
                  grantedModules: v.array(v.partial(v.object({ module: v.string() }))),
                  limits: v.partial(
                    v.object({
                      guestUsers: v.array(
                        v.partial(
                          v.object({ max: v.pipe(v.number(), v.integer()), behavior: v.string() }),
                        ),
                      ),
                      roomsPerGuest: v.array(
                        v.partial(
                          v.object({ max: v.pipe(v.number(), v.integer()), behavior: v.string() }),
                        ),
                      ),
                      monthlyActiveContacts: v.array(
                        v.partial(
                          v.object({ max: v.pipe(v.number(), v.integer()), behavior: v.string() }),
                        ),
                      ),
                    }),
                  ),
                  cloudMeta: v.partial(v.object({})),
                }),
              ),
              activeModules: v.array(v.string()),
              preventedActions: v.partial(
                v.object({
                  activeUsers: v.boolean(),
                  guestUsers: v.boolean(),
                  roomsPerGuest: v.boolean(),
                  privateApps: v.boolean(),
                  marketplaceApps: v.boolean(),
                  monthlyActiveContacts: v.boolean(),
                }),
              ),
              limits: v.partial(
                v.object({
                  activeUsers: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  guestUsers: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  privateApps: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  marketplaceApps: v.partial(v.object({ max: v.pipe(v.number(), v.integer()) })),
                  monthlyActiveContacts: v.partial(
                    v.object({ max: v.pipe(v.number(), v.integer()) }),
                  ),
                }),
              ),
              tags: v.array(v.partial(v.object({ name: v.string(), color: v.string() }))),
              trial: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LicensesAdd: t.procedure
    .input(v.partial(v.object({ license: v.string() })))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LicensesValidate: t.procedure
    .input(
      v.object({
        license: v.pipe(v.string(), v.description('The encrypted license string to validate.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LicensesMaxActiveUsers: t.procedure
    .output(
      v.partial(
        v.object({
          maxActiveUsers: v.pipe(v.number(), v.integer()),
          activeUsers: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsGet: t.procedure
    .input(v.object({ command: v.string() }))
    .output(
      v.partial(
        v.object({
          command: v.partial(
            v.object({
              command: v.string(),
              params: v.string(),
              description: v.string(),
              clientOnly: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsList: t.procedure
    .input(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          commands: v.array(v.partial(v.object({ command: v.string(), clientOnly: v.boolean() }))),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsPreview: t.procedure
    .input(v.object({ command: v.string(), roomId: v.string(), params: v.optional(v.string()) }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CommandsPreview: t.procedure
    .input(
      v.object({
        command: v.pipe(v.string(), v.description('The name of the command to be executed.')),
        roomId: v.pipe(v.string(), v.description('The ID of the room.')),
        tmid: v.pipe(v.string(), v.description('The ID of the thread to run the command.')),
        params: v.optional(
          v.pipe(
            v.string(),
            v.description('Parameters of the command if required. It is `undefined` by default.'),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The triggerId generated by the client that allows the command to interact with the UI',
            ),
          ),
        ),
        previewItem: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('The ID of the selected preview item')),
            type: v.pipe(v.string(), v.description('The type of the selected preview item')),
            value: v.pipe(v.string(), v.description('The value of the selected preview item')),
          }),
          v.description('The data of the preview item to be executed by the command'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CommandsRun: t.procedure
    .input(
      v.object({
        command: v.pipe(v.string(), v.description('The name of the command to be executed.')),
        roomId: v.pipe(v.string(), v.description('The ID of the room.')),
        params: v.optional(
          v.pipe(
            v.string(),
            v.description('Parameters of the command if required. It is `undefined` by default'),
          ),
        ),
        tmid: v.optional(
          v.pipe(v.string(), v.description('The ID of the thread to run the command.')),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The triggerId generated by the client that allows the command to interact with the UI',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Mailer: t.procedure
    .input(
      v.object({
        from: v.pipe(v.string(), v.description('A valid email address to send mails from.')),
        subject: v.pipe(v.string(), v.description('The subject of the email.')),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
            ),
          ),
        ),
        dryrun: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MailerUnsubscribe: t.procedure
    .input(
      v.object({
        _id: v.pipe(v.string(), v.description('The user id of the user that created the mailer')),
        createdAt: v.pipe(v.string(), v.description('The time the mailer was created')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarEventsList: t.procedure
    .input(v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2025-01-01'] })) }))
    .output(v.partial(v.object({ data: v.array(v.partial(v.object({}))), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarEventsInfo: t.procedure
    .input(
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['6909b8ea4e7e8bcf6985b1a8'] })) }),
    )
    .output(
      v.partial(
        v.object({
          event: v.partial(
            v.object({
              _id: v.string(),
              uid: v.string(),
              startTime: v.string(),
              endTime: v.string(),
              subject: v.string(),
              description: v.string(),
              meetingUrl: v.nullable(v.string()),
              reminderMinutesBeforeStart: v.pipe(v.number(), v.integer()),
              reminderTime: v.string(),
              notificationSent: v.boolean(),
              _updatedAt: v.string(),
              source: v.pipe(
                v.string(),
                v.description(
                  'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
                ),
              ),
              seriesMasterId: v.pipe(
                v.string(),
                v.description(
                  'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
                ),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsCreate: t.procedure
    .input(
      v.object({
        startTime: v.pipe(
          v.string(),
          v.description('Enter the time at which the event starts.'),
          v.metadata({ examples: ['2025-11-05T07:17:00.000Z'] }),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Enter the time at which the event ends.'),
            v.metadata({ examples: ['2025-11-05T07:18:00.000Z'] }),
          ),
        ),
        subject: v.pipe(v.string(), v.description('Enter a subject for the event.')),
        description: v.pipe(v.string(), v.description('Enter a description for the event.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder should be sent.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
            ),
            v.metadata({
              examples: [
                'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsUpdate: t.procedure
    .input(
      v.object({
        eventId: v.pipe(v.string(), v.description('Enter the event ID that you want to update.')),
        startTime: v.pipe(v.string(), v.description('Enter the time at which the event starts.')),
        endTime: v.optional(
          v.pipe(v.string(), v.description('Enter the time at which the event ends.')),
        ),
        subject: v.pipe(v.string(), v.description('Enter a subject for the event.')),
        description: v.pipe(v.string(), v.description('Enter a description for the event.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder should be sent.',
            ),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsDelete: t.procedure
    .input(
      v.object({
        eventId: v.pipe(
          v.string(),
          v.description('Enter the event ID that you want to delete.'),
          v.metadata({ examples: ['6909b8ea4e7e8bcf6985b1a8'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsImport: t.procedure
    .input(
      v.object({
        externalId: v.pipe(
          v.string(),
          v.description('Enter the event ID (eid) of the external calendar event.'),
        ),
        startTime: v.pipe(v.string(), v.description('Enter the time at which the event begins.')),
        endTime: v.optional(
          v.pipe(v.string(), v.description('Enter the time at which the event ends.')),
        ),
        subject: v.pipe(v.string(), v.description('Enter the event subject.')),
        description: v.pipe(v.string(), v.description('Enter the event description.')),
        reminderMinutesBeforeStart: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Enter the number of minutes before the event that the reminder must be sent.',
            ),
          ),
        ),
        busy: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enter whether or not you want to set your status as busy.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeTestConnection: t.procedure
    .output(
      v.partial(
        v.object({
          provider: v.pipe(
            v.string(),
            v.description('The configured Exchange sync provider. Either `ews` or `graph`.'),
          ),
          message: v.string(),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeSyncMyCalendar: t.procedure
    .output(
      v.partial(
        v.object({
          upserted: v.pipe(v.number(), v.integer()),
          modified: v.pipe(v.number(), v.integer()),
          deleted: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeSyncMyContacts: t.procedure
    .output(
      v.partial(
        v.object({
          folders: v.pipe(v.number(), v.integer()),
          upserted: v.pipe(v.number(), v.integer()),
          modified: v.pipe(v.number(), v.integer()),
          deleted: v.pipe(v.number(), v.integer()),
          pruned: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ContactsList: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          sort: v.any(),
          text: v.string(),
          favorite: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          items: v.array(ContactSchema),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          syncedTotal: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
            ),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ContactsInfo: t.procedure
    .input(
      v.object({
        contactId: v.pipe(v.string(), v.metadata({ examples: ['690c2b2d4e7e8bcf6985b3d8'] })),
      }),
    )
    .output(v.partial(v.object({ contact: ContactSchema, success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsCreate: t.procedure
    .input(
      v.strictObject({
        givenName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Enter the contact's given name. Required and must contain a non-whitespace character.",
          ),
        ),
        surname: v.optional(v.pipe(v.string(), v.description("Enter the contact's surname."))),
        companyName: v.optional(
          v.pipe(v.string(), v.description("Enter the contact's company name.")),
        ),
        emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.strictObject({ address: v.string(), label: v.optional(v.string()) })),
              v.maxLength(10),
            ),
            v.description('Up to 10 email addresses.'),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.strictObject({ raw: v.string(), label: v.optional(v.string()) })),
              v.maxLength(10),
            ),
            v.description(
              'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ contact: ContactSchema, success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsUpdate: t.procedure
    .input(
      v.strictObject({
        contactId: v.pipe(v.string(), v.description('Enter the contact ID to update.')),
        givenName: v.pipe(v.string(), v.description("Enter the contact's given name.")),
        surname: v.optional(
          v.pipe(
            v.string(),
            v.description("Enter the contact's surname. Omit the field to clear it."),
          ),
        ),
        companyName: v.optional(
          v.pipe(v.string(), v.description("Enter the contact's company name.")),
        ),
        emails: v.optional(
          v.pipe(
            v.array(v.strictObject({ address: v.string(), label: v.optional(v.string()) })),
            v.maxLength(10),
          ),
        ),
        phones: v.optional(
          v.pipe(
            v.array(v.strictObject({ raw: v.string(), label: v.optional(v.string()) })),
            v.maxLength(10),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ contact: ContactSchema, success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsDelete: t.procedure
    .input(
      v.strictObject({
        contactId: v.pipe(
          v.string(),
          v.description('Enter the contact ID to delete.'),
          v.metadata({ examples: ['690c2b2d4e7e8bcf6985b3d8'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsFavorite: t.procedure
    .input(
      v.strictObject({
        contactId: v.pipe(v.string(), v.description('Enter the contact ID.')),
        favorite: v.pipe(
          v.boolean(),
          v.description('Enter `true` to favorite the contact, or `false` to remove the favorite.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdIncoming: t.procedure
    .input(
      v.object({
        'app-id': v.string(),
        action: v.pipe(
          v.string(),
          v.description('The action can either be `handover` or `close-chat`. '),
        ),
        sessionId: v.pipe(v.string(), v.description('The ID of the Rasa session.')),
        actionData: v.optional(
          v.partial(
            v.object({
              targetDepartment: v.pipe(v.string(), v.description('The targeted department.')),
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ msg: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJitsiUpdateTimeout: t.procedure
    .input(
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room Id of the room to update the jitsi timeout.'),
        ),
      }),
    )
    .output(v.partial(v.object({ jitsiTimeout: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdTemplateMessage: t.procedure
    .input(
      v.object({
        appId: v.string(),
        phoneNumbers: v.pipe(
          v.array(v.string()),
          v.description(
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          ),
        ),
        connectedWhatsAppNo: v.pipe(
          v.string(),
          v.description(
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          ),
        ),
        targetAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        targetDepartment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        template: v.pipe(
          v.partial(
            v.object({
              namespace: v.string(),
              name: v.string(),
              language: v.partial(v.object({ code: v.string(), policy: v.string() })),
              components: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    parameters: v.array(
                      v.partial(v.object({ type: v.string(), text: v.string() })),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
