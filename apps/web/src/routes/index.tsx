import { useQuery } from "@tanstack/react-query"
import { api } from "../lib/api"

export function IndexPage() {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await api.users.$get()
      return res.json()
    },
  })

  if (isLoading) return <p className="text-muted-foreground">Loading...</p>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul className="space-y-2">
        {users?.map((user) => (
          <li key={user.id} className="rounded-lg border p-4">
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
