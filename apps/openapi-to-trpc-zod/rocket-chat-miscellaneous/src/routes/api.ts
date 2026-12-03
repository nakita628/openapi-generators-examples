import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContactSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmailInboxList: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        count: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        emailInboxes: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              active: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              email: z.string().exactOptional(),
              description: z.string().exactOptional(),
              senderInfo: z.string().exactOptional(),
              department: z.string().exactOptional(),
              smtp: z
                .object({
                  server: z.string().exactOptional(),
                  port: z.int().exactOptional(),
                  username: z.string().exactOptional(),
                  password: z.string().exactOptional(),
                  secure: z.boolean().exactOptional(),
                })
                .exactOptional(),
              imap: z
                .object({
                  server: z.string().exactOptional(),
                  port: z.int().exactOptional(),
                  username: z.string().exactOptional(),
                  password: z.string().exactOptional(),
                  secure: z.boolean().exactOptional(),
                })
                .exactOptional(),
              _createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              _createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailInbox: t.procedure
    .input(
      z.object({
        _id: z.string().meta({ description: 'Email Id' }).exactOptional(),
        name: z.string().meta({ description: 'The name you wish to set for your email.' }),
        email: z.string().meta({ description: 'The email to be used' }),
        active: z.boolean().meta({ description: 'Set whether or not the email is active.' }),
        description: z
          .string()
          .meta({ description: 'The description for this entry.' })
          .exactOptional(),
        senderInfo: z
          .string()
          .meta({ description: 'Sender info to be attached on outgoing emails.' })
          .exactOptional(),
        department: z
          .string()
          .meta({ description: 'The department to which the email will be available.' })
          .exactOptional(),
        smtp: z
          .object({
            password: z.string().exactOptional(),
            port: z.int().exactOptional(),
            secure: z.boolean().exactOptional(),
            server: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .meta({
            description: 'An object with your SMTP credentials to be used for outgoing emails.',
          }),
        imap: z
          .object({
            password: z.string().exactOptional(),
            port: z.int().exactOptional(),
            secure: z.boolean().exactOptional(),
            server: z.string().exactOptional(),
            username: z.string().exactOptional(),
          })
          .meta({
            description: 'An object having your IMAP credentials to be used for incomming emails.',
          }),
      }),
    )
    .output(z.object({ _id: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmailInboxId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        description: z.string().exactOptional(),
        senderInfo: z.string().exactOptional(),
        department: z.string().exactOptional(),
        smtp: z
          .object({
            server: z.string().exactOptional(),
            port: z.int().exactOptional(),
            username: z.string().exactOptional(),
            password: z.string().exactOptional(),
            secure: z.boolean().exactOptional(),
          })
          .exactOptional(),
        imap: z
          .object({
            server: z.string().exactOptional(),
            port: z.int().exactOptional(),
            username: z.string().exactOptional(),
            password: z.string().exactOptional(),
            secure: z.boolean().exactOptional(),
          })
          .exactOptional(),
        _createdAt: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _createdBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EmailInboxId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(z.object({ _id: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmailInboxSearch: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        emailInbox: z
          .object({
            _id: z.string().exactOptional(),
            active: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            email: z.string().exactOptional(),
            description: z.string().exactOptional(),
            senderInfo: z.string().exactOptional(),
            department: z.string().exactOptional(),
            smtp: z
              .object({
                server: z.string().exactOptional(),
                port: z.int().exactOptional(),
                username: z.string().exactOptional(),
                password: z.string().exactOptional(),
                secure: z.boolean().exactOptional(),
              })
              .exactOptional(),
            imap: z
              .object({
                server: z.string().exactOptional(),
                port: z.int().exactOptional(),
                username: z.string().exactOptional(),
                password: z.string().exactOptional(),
                secure: z.boolean().exactOptional(),
              })
              .exactOptional(),
            _createdAt: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailInboxSendTestId: t.procedure
    .input(z.object({ _id: z.string() }))
    .output(z.object({ _id: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ShieldSvg: t.procedure
    .input(
      z.object({
        type: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        channel: z.string(),
        name: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spotlight: t.procedure
    .input(
      z.object({
        query: z.string(),
        usernames: z.string().exactOptional(),
        type: z.string().exactOptional(),
        rid: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        users: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        rooms: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SmtpCheck: t.procedure
    .output(
      z.object({
        isSMTPConfigured: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Fingerprint: t.procedure
    .input(
      z.object({
        setDeploymentAs: z
          .string()
          .meta({
            description:
              'Specifies how Rocket.Chat should handle a detected deployment fingerprint change. Use `new-workspace` to reset the current workspace registration and register the deployment as a new workspace, or `updated-configuration` to preserve the existing workspace registration and confirm that only the deployment configuration has changed. Either `new-workspace` or `updated-configuration`.',
            examples: ['new-workspace'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LicensesInfo: t.procedure
    .output(
      z.object({
        license: z
          .object({
            license: z
              .object({
                version: z.string().exactOptional(),
                information: z
                  .object({
                    id: z.string().exactOptional(),
                    autoRenew: z.boolean().exactOptional(),
                    createdAt: z.string().exactOptional(),
                    visualExpiration: z.string().exactOptional(),
                    notifyAdminsAt: z.string().exactOptional(),
                    notifyUsersAt: z.string().exactOptional(),
                    trial: z.boolean().exactOptional(),
                    cancellable: z.boolean().exactOptional(),
                    offline: z.boolean().exactOptional(),
                    grantedBy: z.object({}).exactOptional(),
                    grantedTo: z.object({}).exactOptional(),
                    tags: z
                      .array(
                        z.object({
                          name: z.string().exactOptional(),
                          color: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                validation: z
                  .object({
                    serverUrls: z
                      .array(
                        z.object({
                          value: z.string().exactOptional(),
                          type: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    cloudWorkspaceId: z.string().exactOptional(),
                    serverUniqueId: z.string().exactOptional(),
                    validPeriods: z
                      .array(
                        z.object({
                          validUntil: z.string().exactOptional(),
                          invalidBehavior: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    legalTextAgreement: z
                      .object({
                        type: z.string().exactOptional(),
                        acceptedVia: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    statisticsReport: z
                      .object({
                        required: z.boolean().exactOptional(),
                        allowedStaleInDays: z.int().exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                grantedModules: z
                  .array(z.object({ module: z.string().exactOptional() }))
                  .exactOptional(),
                limits: z
                  .object({
                    guestUsers: z
                      .array(
                        z.object({
                          max: z.int().exactOptional(),
                          behavior: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    roomsPerGuest: z
                      .array(
                        z.object({
                          max: z.int().exactOptional(),
                          behavior: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    monthlyActiveContacts: z
                      .array(
                        z.object({
                          max: z.int().exactOptional(),
                          behavior: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                cloudMeta: z.object({}).exactOptional(),
              })
              .exactOptional(),
            activeModules: z.array(z.string()).exactOptional(),
            preventedActions: z
              .object({
                activeUsers: z.boolean().exactOptional(),
                guestUsers: z.boolean().exactOptional(),
                roomsPerGuest: z.boolean().exactOptional(),
                privateApps: z.boolean().exactOptional(),
                marketplaceApps: z.boolean().exactOptional(),
                monthlyActiveContacts: z.boolean().exactOptional(),
              })
              .exactOptional(),
            limits: z
              .object({
                activeUsers: z.object({ max: z.int().exactOptional() }).exactOptional(),
                guestUsers: z.object({ max: z.int().exactOptional() }).exactOptional(),
                privateApps: z.object({ max: z.int().exactOptional() }).exactOptional(),
                marketplaceApps: z.object({ max: z.int().exactOptional() }).exactOptional(),
                monthlyActiveContacts: z.object({ max: z.int().exactOptional() }).exactOptional(),
              })
              .exactOptional(),
            tags: z
              .array(
                z.object({ name: z.string().exactOptional(), color: z.string().exactOptional() }),
              )
              .exactOptional(),
            trial: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LicensesAdd: t.procedure
    .input(z.object({ license: z.string().exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LicensesValidate: t.procedure
    .input(
      z.object({
        license: z.string().meta({ description: 'The encrypted license string to validate.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LicensesMaxActiveUsers: t.procedure
    .output(
      z.object({
        maxActiveUsers: z.int().exactOptional(),
        activeUsers: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsGet: t.procedure
    .input(z.object({ command: z.string() }))
    .output(
      z.object({
        command: z
          .object({
            command: z.string().exactOptional(),
            params: z.string().exactOptional(),
            description: z.string().exactOptional(),
            clientOnly: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsList: t.procedure
    .input(
      z.object({
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        commands: z
          .array(
            z.object({
              command: z.string().exactOptional(),
              clientOnly: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandsPreview: t.procedure
    .input(
      z.object({ command: z.string(), roomId: z.string(), params: z.string().exactOptional() }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CommandsPreview: t.procedure
    .input(
      z.object({
        command: z.string().meta({ description: 'The name of the command to be executed.' }),
        roomId: z.string().meta({ description: 'The ID of the room.' }),
        tmid: z.string().meta({ description: 'The ID of the thread to run the command.' }),
        params: z
          .string()
          .meta({
            description: 'Parameters of the command if required. It is `undefined` by default.',
          })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'The triggerId generated by the client that allows the command to interact with the UI',
          })
          .exactOptional(),
        previewItem: z
          .object({
            id: z.string().meta({ description: 'The ID of the selected preview item' }),
            type: z.string().meta({ description: 'The type of the selected preview item' }),
            value: z.string().meta({ description: 'The value of the selected preview item' }),
          })
          .meta({ description: 'The data of the preview item to be executed by the command' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CommandsRun: t.procedure
    .input(
      z.object({
        command: z.string().meta({ description: 'The name of the command to be executed.' }),
        roomId: z.string().meta({ description: 'The ID of the room.' }),
        params: z
          .string()
          .meta({
            description: 'Parameters of the command if required. It is `undefined` by default',
          })
          .exactOptional(),
        tmid: z
          .string()
          .meta({ description: 'The ID of the thread to run the command.' })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'The triggerId generated by the client that allows the command to interact with the UI',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Mailer: t.procedure
    .input(
      z.object({
        from: z.string().meta({ description: 'A valid email address to send mails from.' }),
        subject: z.string().meta({ description: 'The subject of the email.' }),
        body: z
          .string()
          .meta({
            description:
              "The body of the email. You must use `[unsubscribe]` for the unsubscription link. You may use `[name]`, `[fname]`, `[lname]` for the user's full name, first name or last name, respectively. You may use `[email]` for the user's email.",
          })
          .exactOptional(),
        dryrun: z
          .string()
          .meta({
            description:
              'A boolean value. If true, will only send one email to the same address as in the `From` parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MailerUnsubscribe: t.procedure
    .input(
      z.object({
        _id: z.string().meta({ description: 'The user id of the user that created the mailer' }),
        createdAt: z.string().meta({ description: 'The time the mailer was created' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarEventsList: t.procedure
    .input(z.object({ date: z.string().meta({ examples: ['2025-01-01'] }) }))
    .output(
      z.object({
        data: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarEventsInfo: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['6909b8ea4e7e8bcf6985b1a8'] }) }))
    .output(
      z.object({
        event: z
          .object({
            _id: z.string().exactOptional(),
            uid: z.string().exactOptional(),
            startTime: z.string().exactOptional(),
            endTime: z.string().exactOptional(),
            subject: z.string().exactOptional(),
            description: z.string().exactOptional(),
            meetingUrl: z.string().nullable().exactOptional(),
            reminderMinutesBeforeStart: z.int().exactOptional(),
            reminderTime: z.string().exactOptional(),
            notificationSent: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            source: z
              .string()
              .meta({
                description:
                  'The integration that owns the event. Set to `outlook` for events imported by the Microsoft Exchange server-to-server sync. Not present on events created in Rocket.Chat or imported by the legacy desktop integration.',
              })
              .exactOptional(),
            seriesMasterId: z
              .string()
              .meta({
                description:
                  'The external ID of the recurring series that the event belongs to. Set on occurrences of recurring events imported by the Microsoft Exchange server-to-server sync.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsCreate: t.procedure
    .input(
      z.object({
        startTime: z
          .string()
          .meta({
            description: 'Enter the time at which the event starts.',
            examples: ['2025-11-05T07:17:00.000Z'],
          }),
        endTime: z
          .string()
          .meta({
            description: 'Enter the time at which the event ends.',
            examples: ['2025-11-05T07:18:00.000Z'],
          })
          .exactOptional(),
        subject: z.string().meta({ description: 'Enter a subject for the event.' }),
        description: z.string().meta({ description: 'Enter a description for the event.' }),
        reminderMinutesBeforeStart: z
          .int()
          .meta({
            description:
              'Enter the number of minutes before the event that the reminder should be sent.',
            examples: [10],
          })
          .exactOptional(),
        busy: z
          .boolean()
          .meta({ description: 'Enter whether or not you want to set your status as busy.' })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description:
              'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
            examples: [
              'NWwwcnU3NmM1NW03dDRtZGdkMWNjNDRmamsgcmFjaGFuYS52aXNhdmFkaXlhQHJvY2tldC5jaGF0',
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsUpdate: t.procedure
    .input(
      z.object({
        eventId: z.string().meta({ description: 'Enter the event ID that you want to update.' }),
        startTime: z.string().meta({ description: 'Enter the time at which the event starts.' }),
        endTime: z
          .string()
          .meta({ description: 'Enter the time at which the event ends.' })
          .exactOptional(),
        subject: z.string().meta({ description: 'Enter a subject for the event.' }),
        description: z.string().meta({ description: 'Enter a description for the event.' }),
        reminderMinutesBeforeStart: z
          .int()
          .meta({
            description:
              'Enter the number of minutes before the event that the reminder should be sent.',
          })
          .exactOptional(),
        busy: z
          .boolean()
          .meta({ description: 'Enter whether or not you want to set your status as busy.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsDelete: t.procedure
    .input(
      z.object({
        eventId: z
          .string()
          .meta({
            description: 'Enter the event ID that you want to delete.',
            examples: ['6909b8ea4e7e8bcf6985b1a8'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CalendarEventsImport: t.procedure
    .input(
      z.object({
        externalId: z
          .string()
          .meta({ description: 'Enter the event ID (eid) of the external calendar event.' }),
        startTime: z.string().meta({ description: 'Enter the time at which the event begins.' }),
        endTime: z
          .string()
          .meta({ description: 'Enter the time at which the event ends.' })
          .exactOptional(),
        subject: z.string().meta({ description: 'Enter the event subject.' }),
        description: z.string().meta({ description: 'Enter the event description.' }),
        reminderMinutesBeforeStart: z
          .int()
          .meta({
            description:
              'Enter the number of minutes before the event that the reminder must be sent.',
          })
          .exactOptional(),
        busy: z
          .boolean()
          .meta({ description: 'Enter whether or not you want to set your status as busy.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeTestConnection: t.procedure
    .output(
      z.object({
        provider: z
          .string()
          .meta({ description: 'The configured Exchange sync provider. Either `ews` or `graph`.' })
          .exactOptional(),
        message: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeSyncMyCalendar: t.procedure
    .output(
      z.object({
        upserted: z.int().exactOptional(),
        modified: z.int().exactOptional(),
        deleted: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExchangeSyncMyContacts: t.procedure
    .output(
      z.object({
        folders: z.int().exactOptional(),
        upserted: z.int().exactOptional(),
        modified: z.int().exactOptional(),
        deleted: z.int().exactOptional(),
        pruned: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ContactsList: t.procedure
    .input(
      z.object({
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
        favorite: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        items: z.array(ContactSchema).exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        syncedTotal: z
          .int()
          .meta({
            description:
              'Number of Outlook-synced contacts owned by the caller. `0` without the `outlook-calendar` license.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ContactsInfo: t.procedure
    .input(z.object({ contactId: z.string().meta({ examples: ['690c2b2d4e7e8bcf6985b3d8'] }) }))
    .output(
      z.object({ contact: ContactSchema.exactOptional(), success: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsCreate: t.procedure
    .input(
      z.strictObject({
        givenName: z
          .string()
          .min(1)
          .meta({
            description:
              "Enter the contact's given name. Required and must contain a non-whitespace character.",
          }),
        surname: z.string().meta({ description: "Enter the contact's surname." }).exactOptional(),
        companyName: z
          .string()
          .meta({ description: "Enter the contact's company name." })
          .exactOptional(),
        emails: z
          .array(z.strictObject({ address: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .meta({ description: 'Up to 10 email addresses.' })
          .exactOptional(),
        phones: z
          .array(z.strictObject({ raw: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .meta({
            description:
              'Up to 10 phone numbers. When `raw` includes a resolvable country code, the response also includes `e164`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ contact: ContactSchema.exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsUpdate: t.procedure
    .input(
      z.strictObject({
        contactId: z.string().meta({ description: 'Enter the contact ID to update.' }),
        givenName: z.string().meta({ description: "Enter the contact's given name." }),
        surname: z
          .string()
          .meta({ description: "Enter the contact's surname. Omit the field to clear it." })
          .exactOptional(),
        companyName: z
          .string()
          .meta({ description: "Enter the contact's company name." })
          .exactOptional(),
        emails: z
          .array(z.strictObject({ address: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .exactOptional(),
        phones: z
          .array(z.strictObject({ raw: z.string(), label: z.string().exactOptional() }))
          .max(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ contact: ContactSchema.exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsDelete: t.procedure
    .input(
      z.strictObject({
        contactId: z
          .string()
          .meta({
            description: 'Enter the contact ID to delete.',
            examples: ['690c2b2d4e7e8bcf6985b3d8'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ContactsFavorite: t.procedure
    .input(
      z.strictObject({
        contactId: z.string().meta({ description: 'Enter the contact ID.' }),
        favorite: z
          .boolean()
          .meta({
            description: 'Enter `true` to favorite the contact, or `false` to remove the favorite.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdIncoming: t.procedure
    .input(
      z.object({
        'app-id': z.string(),
        action: z
          .string()
          .meta({ description: 'The action can either be `handover` or `close-chat`. ' }),
        sessionId: z.string().meta({ description: 'The ID of the Rasa session.' }),
        actionData: z
          .object({
            targetDepartment: z
              .string()
              .meta({ description: 'The targeted department.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ msg: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoConferenceJitsiUpdateTimeout: t.procedure
    .input(
      z.object({
        roomId: z
          .string()
          .meta({ description: 'The room Id of the room to update the jitsi timeout.' }),
      }),
    )
    .output(
      z.object({ jitsiTimeout: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppsPublicAppIdTemplateMessage: t.procedure
    .input(
      z.object({
        appId: z.string(),
        phoneNumbers: z
          .array(z.string())
          .meta({
            description:
              'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          }),
        connectedWhatsAppNo: z
          .string()
          .meta({
            description:
              'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          }),
        targetAgent: z
          .string()
          .meta({
            description:
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
          })
          .exactOptional(),
        targetDepartment: z
          .string()
          .meta({
            description:
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
          })
          .exactOptional(),
        template: z
          .object({
            namespace: z.string().exactOptional(),
            name: z.string().exactOptional(),
            language: z
              .object({ code: z.string().exactOptional(), policy: z.string().exactOptional() })
              .exactOptional(),
            components: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  parameters: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
