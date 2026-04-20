export interface User {
  email: string
  password: string
  name: string
  country: string
  mobile: string
}

export class AuthStorage {
  private static readonly STORAGE_KEY = 'registered_users'

  static getUsers(): User[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  static saveUser(user: User): void {
    const users = this.getUsers()
    const existingIndex = users.findIndex(u => u.email === user.email)
    
    if (existingIndex >= 0) {
      users[existingIndex] = user
    } else {
      users.push(user)
    }
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users))
  }

  static findUser(email: string): User | undefined {
    const users = this.getUsers()
    return users.find(u => u.email === email)
  }

  static validateLogin(email: string, password: string): { success: boolean; error?: string } {
    const user = this.findUser(email)
    
    if (!user) {
      return { success: false, error: 'No account found with this email address' }
    }
    
    if (user.password !== password) {
      return { success: false, error: 'Incorrect password' }
    }
    
    return { success: true }
  }
}
