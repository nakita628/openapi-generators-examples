import * as z from 'zod'

export const AcademicCertificateSchemaSchema = z.object({
  CertificateData: z.object({
    Examination: z.object({
      month: z
        .string()
        .min(1)
        .meta({ examples: ['MARCH'] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['SENION SCHOOL CERTIFICATE EXAMINATION'] }),
      year: z
        .string()
        .min(1)
        .meta({ examples: [2019] }),
    }),
    Performance: z.object({
      Subjects: z.array(
        z.object({
          code: z
            .string()
            .min(1)
            .meta({ examples: [30] }),
          gp: z.string().meta({ examples: [''] }),
          gpMax: z.string().meta({ examples: [''] }),
          grade: z
            .string()
            .min(1)
            .meta({ examples: ['A2'] }),
          marksMax: z.int().meta({ examples: [''] }),
          marksMaxPractical: z.int().meta({ examples: [''] }),
          marksMaxTheory: z.int().meta({ examples: [''] }),
          marksPractical: z.int().meta({ examples: [17] }),
          marksTheory: z.int().meta({ examples: [70] }),
          marksTotal: z.int().meta({ examples: [87] }),
          name: z
            .string()
            .min(1)
            .meta({ examples: ['ECONOMICS'] }),
        }),
      ),
      cgpa: z.string().meta({ examples: [''] }),
      cgpaMax: z.string().meta({ examples: [''] }),
      grade: z.string().meta({ examples: [''] }),
      marksMax: z.string().meta({ examples: [''] }),
      marksTotal: z.string().meta({ examples: [''] }),
      percentage: z.string().meta({ examples: [''] }),
      result: z
        .string()
        .min(1)
        .meta({ examples: ['PASS'] }),
      resultDate: z
        .string()
        .min(1)
        .meta({ examples: ['02-05-2019'] }),
      updateDate: z.string().meta({ examples: [''] }),
    }),
    School: z.object({
      code: z
        .string()
        .min(1)
        .meta({ examples: [20020] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['DELHI PUBLIC SCHOOL GURGAON'] }),
    }),
  }),
  IssuedBy: z.object({
    Organization: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [''] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z.string().meta({ examples: [''] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      code: z.string().meta({ examples: [''] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['Central Board of Secondary Education'] }),
      tin: z.string().meta({ examples: [''] }),
      type: z
        .string()
        .min(1)
        .meta({ examples: ['CG'] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  IssuedTo: z.object({
    Person: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [null] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z
          .string()
          .min(1)
          .meta({ examples: ['permanent'] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      Photo: z.object({ format: z.string() }),
      category: z
        .string()
        .min(1)
        .meta({ examples: ['SC'] }),
      disabilityStatus: z.string().meta({ examples: [''] }),
      dob: z
        .string()
        .min(1)
        .meta({ examples: ['01-10-1988'] }),
      email: z.string().meta({ examples: [''] }),
      gender: z.string().meta({ examples: [''] }),
      maritalStatus: z.string().meta({ examples: [''] }),
      motherName: z
        .string()
        .min(1)
        .meta({ examples: ['SUNITA DEVI'] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['ANAND KUMAR'] }),
      phone: z.string().meta({ examples: [''] }),
      religion: z.string().meta({ examples: [''] }),
      swd: z
        .string()
        .min(1)
        .meta({ examples: ['PRAMOD KUMAR'] }),
      swdIndicator: z
        .string()
        .min(1)
        .meta({ examples: ['S'] }),
      title: z.string().meta({ examples: [''] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  issueDate: z.string().meta({ examples: [' '] }),
  issuedAt: z.string().meta({ examples: [''] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Secondary School Certificate'] }),
  number: z.int().meta({ examples: [1100044] }),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['SSCER'] }),
  validFromDate: z.string().meta({ examples: [' '] }),
})

export type AcademicCertificateSchemaSchema = z.infer<typeof AcademicCertificateSchemaSchema>

export const ConsentArtifactSchemaSchema = z.object({
  consent: z.object({
    consentId: z
      .uuid()
      .min(1)
      .meta({
        description: 'A unique consent id in UUID format.',
        examples: ['ea9c43aa-7f5a-4bf3-a0be-e1caa24737ba'],
      }),
    data: z.object({ id: z.string().min(1) }),
    dataConsumer: z.object({ id: z.string().min(1) }),
    dataProvider: z.object({ id: z.string().min(1) }),
    permission: z.object({
      access: z.string().min(1),
      dateRange: z.object({
        from: z.iso
          .datetime({ offset: true })
          .min(1)
          .meta({
            description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
          }),
        to: z.iso
          .datetime({ offset: true })
          .min(1)
          .meta({
            description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
          }),
      }),
      frequency: z.object({ repeats: z.number(), unit: z.string().min(1), value: z.number() }),
    }),
    purpose: z.object({ description: z.string().min(1) }),
    timestamp: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({
        description: 'Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ',
      }),
    user: z.object({
      email: z.string().min(1),
      idNumber: z.string().min(1),
      idType: z.string().min(1),
      mobile: z.string().min(1),
    }),
  }),
  signature: z.object({ signature: z.string() }),
})

export type ConsentArtifactSchemaSchema = z.infer<typeof ConsentArtifactSchemaSchema>

export const DrivingLicenseSchemaSchema = z.object({
  CertificateData: z.object({
    DrivingLicense: z
      .object({
        abbreviation: z.string().meta({ examples: ['MCWG'] }),
        code: z
          .string()
          .min(1)
          .meta({ examples: ['NT'] }),
        description: z.string().meta({ examples: ['Motor Cycle with Gear(Non Transport)'] }),
        endorseDate: z.string().meta({ examples: ['01-01-1990'] }),
        issueDate: z.string(),
      })
      .exactOptional(),
  }),
  IssuedBy: z.object({
    Organization: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [''] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z.string().meta({ examples: ['present'] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      code: z.string().meta({ examples: [''] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: [''] }),
      tin: z.string().meta({ examples: [''] }),
      type: z
        .string()
        .min(1)
        .meta({ examples: ['CG'] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  IssuedTo: z.object({
    Person: z
      .looseObject({
        Address: z.object({
          country: z
            .string()
            .min(1)
            .meta({ examples: ['IN'] }),
          district: z.string().meta({ examples: [''] }),
          house: z.string().meta({ examples: [''] }),
          landmark: z.string().meta({ examples: [null] }),
          line1: z.string().meta({ examples: [''] }),
          line2: z.string().meta({ examples: [''] }),
          locality: z.string().meta({ examples: [''] }),
          pin: z.string().meta({ examples: [''] }),
          state: z.string().meta({ examples: [''] }),
          type: z
            .string()
            .min(1)
            .meta({ examples: ['permanent'] }),
          vtc: z.string().meta({ examples: [''] }),
        }),
        Photo: z.object({ format: z.string() }),
        dob: z
          .string()
          .min(1)
          .meta({ examples: ['01-10-1988'] }),
        email: z.string().meta({ examples: [''] }),
        gender: z.string().meta({ examples: ['M'] }),
        maritalStatus: z.string().meta({ examples: [''] }),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['ANAND KUMAR'] }),
        phone: z.string().meta({ examples: [''] }),
        religion: z.string().meta({ examples: [''] }),
        swd: z
          .string()
          .min(1)
          .meta({ examples: ['PRAMOD KUMAR'] }),
        swdIndicator: z
          .string()
          .min(1)
          .meta({ examples: ['S'] }),
        title: z.string().meta({ examples: [''] }),
        uid: z.string().meta({ examples: [''] }),
      })
      .refine((val) => ['motherName', 'disabilityStatus', 'category'].every((key) => key in val)),
  }),
  expiryDate: z
    .string()
    .meta({ examples: ['31-12-2010'] })
    .exactOptional(),
  issueDate: z.string().meta({ examples: ['01-01-1990'] }),
  issuedAt: z.string().meta({ examples: ['New Delhi'] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Driving License'] }),
  number: z.int().meta({ examples: ['DL012345678'] }),
  prevNumber: z
    .int()
    .meta({ examples: [1234] })
    .exactOptional(),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['DRVLC'] }),
  validFromDate: z.string().meta({ examples: ['01-01-1990'] }),
})

export type DrivingLicenseSchemaSchema = z.infer<typeof DrivingLicenseSchemaSchema>

export const VehicleRegistrationSchemaSchema = z.object({
  CertificateData: z.object({
    VehicleRegistration: z
      .object({
        Insurance: z
          .object({
            companyName: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            policyNo: z.string().min(1).exactOptional(),
            validTill: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
          })
          .exactOptional(),
        Vehicle: z
          .object({
            chasisNo: z.string().min(1).exactOptional(),
            class: z.object({}).exactOptional(),
            color: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            cubicCapacity: z.object({}).exactOptional(),
            cylinder: z.object({}).exactOptional(),
            engineNo: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            fitTill: z.object({}).exactOptional(),
            fuelDesc: z.object({}).exactOptional(),
            make: z.object({}).exactOptional(),
            mfgDate: z.object({}).exactOptional(),
            model: z.string().min(1).exactOptional(),
            seatCapacity: z.string().min(1).exactOptional(),
            sleeperCapacity: z.string().min(1).exactOptional(),
            standingCapacity: z.object({}).exactOptional(),
            unladenWeight: z.string().min(1).exactOptional(),
            wheelbase: z.object({}).exactOptional(),
          })
          .exactOptional(),
        financer: z.string().min(1),
        normsDesc: z.string().meta({ examples: ['SSCER'] }),
        statusDate: z.string().min(1),
      })
      .exactOptional(),
  }),
  IssuedBy: z.object({
    Organization: z.object({
      Address: z.object({
        country: z
          .string()
          .min(1)
          .meta({ examples: ['IN'] }),
        district: z.string().meta({ examples: [''] }),
        house: z.string().meta({ examples: [''] }),
        landmark: z.string().meta({ examples: [''] }),
        line1: z.string().meta({ examples: [''] }),
        line2: z.string().meta({ examples: [''] }),
        locality: z.string().meta({ examples: [''] }),
        pin: z.string().meta({ examples: [''] }),
        state: z.string().meta({ examples: [''] }),
        type: z.string().meta({ examples: [''] }),
        vtc: z.string().meta({ examples: [''] }),
      }),
      code: z.string().meta({ examples: [''] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: [''] }),
      tin: z.string().meta({ examples: [''] }),
      type: z
        .string()
        .min(1)
        .meta({ examples: ['CG'] }),
      uid: z.string().meta({ examples: [''] }),
    }),
  }),
  IssuedTo: z.object({
    Person: z
      .looseObject({
        Address: z.object({
          country: z
            .string()
            .min(1)
            .meta({ examples: ['IN'] }),
          district: z.string().meta({ examples: [''] }),
          house: z.string().meta({ examples: [''] }),
          landmark: z.string().meta({ examples: [null] }),
          line1: z.string().meta({ examples: [''] }),
          line2: z.string().meta({ examples: [''] }),
          locality: z.string().meta({ examples: [''] }),
          pin: z.string().meta({ examples: [''] }),
          state: z.string().meta({ examples: [''] }),
          type: z
            .string()
            .min(1)
            .meta({ examples: ['permanent'] }),
          vtc: z.string().meta({ examples: [''] }),
        }),
        Photo: z.object({ format: z.string() }),
        dob: z
          .string()
          .min(1)
          .meta({ examples: ['01-10-1988'] }),
        email: z.string().meta({ examples: [''] }),
        gender: z.string().meta({ examples: [''] }),
        maritalStatus: z.string().meta({ examples: [''] }),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['ANAND KUMAR'] }),
        phone: z.string().meta({ examples: [''] }),
        religion: z.string().meta({ examples: [''] }),
        swd: z
          .string()
          .min(1)
          .meta({ examples: ['PRAMOD KUMAR'] }),
        swdIndicator: z
          .string()
          .min(1)
          .meta({ examples: ['S'] }),
        title: z.string().meta({ examples: [''] }),
        uid: z.string().meta({ examples: [''] }),
      })
      .refine((val) => ['motherName', 'disabilityStatus', 'category'].every((key) => key in val)),
  }),
  expiryDate: z
    .string()
    .meta({ examples: [' '] })
    .exactOptional(),
  issueDate: z.string().meta({ examples: ['01-01-1980'] }),
  issuedAt: z.string().meta({ examples: ['New Delhi'] }),
  language: z
    .string()
    .min(1)
    .meta({ examples: [99] }),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Vehicle Registration'] }),
  number: z.int().meta({ examples: ['DL01AB1234'] }),
  status: z
    .string()
    .min(1)
    .meta({ examples: ['A'] }),
  type: z.string().meta({ examples: ['RVCER'] }),
  validFromDate: z.string().meta({ examples: [' '] }),
})

export type VehicleRegistrationSchemaSchema = z.infer<typeof VehicleRegistrationSchemaSchema>
