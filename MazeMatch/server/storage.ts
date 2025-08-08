import { type FormSubmission, type InsertFormSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission>;
  getFormSubmissions(): Promise<FormSubmission[]>;
  getFormSubmissionById(id: string): Promise<FormSubmission | undefined>;
}

export class MemStorage implements IStorage {
  private formSubmissions: Map<string, FormSubmission>;

  constructor() {
    this.formSubmissions = new Map();
  }

  async createFormSubmission(insertSubmission: InsertFormSubmission): Promise<FormSubmission> {
    const id = randomUUID();
    const submission: FormSubmission = {
      id,
      createdAt: new Date(),
      email: insertSubmission.email,
      nombre: insertSubmission.nombre,
      empresa: insertSubmission.empresa,
      celular: insertSubmission.celular,
      companyFocus: insertSubmission.companyFocus as string[],
      companySize: insertSubmission.companySize as string[],
      clientSectors: insertSubmission.clientSectors as string[],
      monthlyProjects: insertSubmission.monthlyProjects,
      budgetRange: insertSubmission.budgetRange,
      peakMonths: (insertSubmission.peakMonths as string[]) || null,
      activationType: (insertSubmission.activationType as string[]) || null,
      painPoints: insertSubmission.painPoints as string[],
      providerPriorities: insertSubmission.providerPriorities as string[],
      upcomingProjects: insertSubmission.upcomingProjects || null,
      switchReasons: (insertSubmission.switchReasons as string[]) || null,
      communicationChannel: insertSubmission.communicationChannel,
      bestTimeToContact: insertSubmission.bestTimeToContact,
      newsletter: insertSubmission.newsletter,
    };
    this.formSubmissions.set(id, submission);
    return submission;
  }

  async getFormSubmissions(): Promise<FormSubmission[]> {
    return Array.from(this.formSubmissions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getFormSubmissionById(id: string): Promise<FormSubmission | undefined> {
    return this.formSubmissions.get(id);
  }
}

export const storage = new MemStorage();
