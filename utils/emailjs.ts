import emailjs from '@emailjs/browser'

export interface EmailData extends Record<string, unknown> {
  from_name: string
  from_email: string
  message: string
  phone?: string
}

export const sendEmail = async (data: EmailData) => {
  try {
    const result = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      data,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    )

    return { success: true, result }
  } catch (error) {
    return { success: false, error }
  }
}
