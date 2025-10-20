import AdminClient from "./admin-client";

export default function AdminPage() {
  return (
    <div className="p-4 sm:p-6 flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Panel de Administración</h1>
        <p className="text-muted-foreground mt-2">Gestiona usuarios y reservas.</p>
      </div>
      <AdminClient />
    </div>
  );
}
