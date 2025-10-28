# Delete Question Feature - Admin Guide

## 🎯 Overview

Admin users can now delete questions directly from the question list on the Topic Page. This feature is only visible to users with the ADMIN role.

## ✨ New Features Added

### 1. **Delete Button on Questions**
- Each question card now shows a **"🗑️ Delete"** button (only for admin users)
- Button appears next to the difficulty badge
- Styled with a red gradient background
- Hover effect with shadow animation

### 2. **Confirmation Dialog**
- When clicking delete, a browser confirmation dialog appears
- Prevents accidental deletions
- User must confirm before the question is deleted

### 3. **Success/Error Messages**
- Success message: "Question deleted successfully!" (green)
- Error message: Shows specific error or "Failed to delete question" (red)
- Messages auto-dismiss after 3 seconds
- Smooth slide-down animation

### 4. **Auto-Refresh**
- After successful deletion, the question list automatically refreshes
- No need to manually reload the page
- Smooth user experience

## 🔧 Technical Implementation

### **Backend Changes:**

**AdminController.java** (Already existed)
```java
@DeleteMapping("/questions/{id}")
public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
    questionService.deleteQuestion(id);
    return ResponseEntity.ok().build();
}
```

**QuestionService.java** (Already existed)
```java
public void deleteQuestion(Long id) {
    Question question = getQuestionById(id);
    questionRepository.delete(question);
}
```

**SecurityConfig.java** (Already configured)
```java
.antMatchers("/api/admin/**").hasRole("ADMIN")
```

### **Frontend Changes:**

**1. TopicPage.js**
- Added `adminAPI` import
- Added `useAuth` hook to check user role
- Added `deleteMessage` state for success/error messages
- Added `handleDeleteQuestion` function
- Added `isAdmin()` helper function
- Updated question card to show delete button for admins
- Added message display area

**2. TopicPage.css**
- Added `.delete-button` styling with red gradient
- Added `.question-header-actions` for button layout
- Added `.message` styling for success/error messages
- Added `@keyframes slideDown` animation

**3. api.js** (Already existed)
```javascript
export const adminAPI = {
  createQuestion: (data) => api.post('/admin/questions', data),
  updateQuestion: (id, data) => api.put(`/admin/questions/${id}`, data),
  deleteQuestion: (id) => api.delete(`/admin/questions/${id}`),
};
```

## 🚀 How to Use

### **Step 1: Login as Admin**
1. Go to `http://localhost:3000`
2. Click **Login**
3. Enter:
   - Username: `admin`
   - Password: `admin123`

### **Step 2: Navigate to Questions**
1. Click on any subject (e.g., Python, SQL, etc.)
2. Click on a topic in the left sidebar
3. You'll see the list of questions

### **Step 3: Delete a Question**
1. Find the question you want to delete
2. You'll see a **"🗑️ Delete"** button next to the difficulty badge
3. Click the **Delete** button
4. A confirmation dialog will appear: "Are you sure you want to delete this question?"
5. Click **OK** to confirm or **Cancel** to abort
6. If confirmed:
   - Question is deleted from the database
   - Success message appears: "Question deleted successfully!"
   - Question list automatically refreshes
   - Deleted question is removed from the view

### **Step 4: Verify Deletion**
- The question is immediately removed from the list
- Refresh the page to confirm it's permanently deleted
- The question count is updated

## 🎨 UI Features

### **Delete Button Styling:**
- **Color:** Red gradient (from #ff6b6b to #ee5a6f)
- **Icon:** 🗑️ trash can emoji
- **Text:** "Delete"
- **Hover Effect:** Lifts up with shadow
- **Active Effect:** Presses down

### **Message Styling:**
- **Success:** Green background with dark green text
- **Error:** Red background with dark red text
- **Animation:** Slides down from top
- **Auto-dismiss:** Disappears after 3 seconds

### **Visibility:**
- **Admin Users:** See delete button on all questions
- **Regular Users:** No delete button visible
- **Not Logged In:** No delete button visible

## 🔒 Security

### **Role-Based Access Control:**
1. **Backend Protection:**
   - Endpoint: `/api/admin/questions/{id}` requires ADMIN role
   - Spring Security enforces role check
   - Returns 403 Forbidden if user is not admin

2. **Frontend Protection:**
   - Delete button only rendered for admin users
   - `isAdmin()` function checks user roles
   - Even if button is shown, backend validates permissions

3. **JWT Authentication:**
   - Token must be valid and not expired
   - Token must contain ADMIN role
   - Token sent in Authorization header

## 📊 API Endpoint

### **DELETE /api/admin/questions/{id}**

**Request:**
```bash
DELETE /api/admin/questions/39
Headers:
  Authorization: Bearer <JWT_TOKEN>
  Content-Type: application/json
```

**Response (Success):**
```
HTTP/1.1 200 OK
Content-Length: 0
```

**Response (Not Found):**
```json
HTTP/1.1 404 Not Found
{
  "message": "Question not found with id: 39"
}
```

**Response (Unauthorized):**
```
HTTP/1.1 403 Forbidden
```

## 🧪 Testing

### **Test 1: Delete as Admin**
1. Login as admin
2. Navigate to any topic with questions
3. Click delete on a question
4. Confirm deletion
5. ✅ Expected: Question deleted, success message shown

### **Test 2: Delete as Regular User**
1. Register a new user (gets USER role)
2. Login with new user
3. Navigate to any topic with questions
4. ✅ Expected: No delete button visible

### **Test 3: Delete Without Login**
1. Don't login
2. Navigate to any topic with questions
3. ✅ Expected: No delete button visible

### **Test 4: Backend Security**
```bash
# Try to delete without token
curl -X DELETE http://localhost:8080/api/admin/questions/1

# Expected: 403 Forbidden
```

### **Test 5: Cancel Deletion**
1. Login as admin
2. Click delete on a question
3. Click "Cancel" in confirmation dialog
4. ✅ Expected: Question NOT deleted, still visible

## 🐛 Troubleshooting

### **Issue 1: Delete button not showing**
**Possible Causes:**
- Not logged in as admin
- User doesn't have ADMIN role
- Frontend not updated

**Solution:**
1. Logout and login again with admin credentials
2. Check browser console for errors
3. Verify user roles in localStorage: `localStorage.getItem('roles')`

### **Issue 2: "Failed to delete question" error**
**Possible Causes:**
- Question doesn't exist
- Token expired
- Network error

**Solution:**
1. Refresh the page to get updated question list
2. Logout and login again to get new token
3. Check backend logs for errors

### **Issue 3: Question not removed from list**
**Possible Causes:**
- Auto-refresh failed
- Network error

**Solution:**
1. Manually refresh the page (F5)
2. Check browser console for errors
3. Verify question was actually deleted in database

## 📝 Example Workflow

**Scenario:** Admin wants to remove an outdated question

1. **Login:**
   - Username: `admin`
   - Password: `admin123`

2. **Navigate:**
   - Click "Python" subject
   - Click "Python Basics" topic

3. **Find Question:**
   - Scroll through questions
   - Find: "What is Python 2.7?" (outdated)

4. **Delete:**
   - Click "🗑️ Delete" button
   - Confirm: "Are you sure you want to delete this question?"
   - Click "OK"

5. **Verify:**
   - Success message: "Question deleted successfully!"
   - Question removed from list
   - Question count updated

## 🎯 Summary

### **What Works:**
✅ Admin users can delete questions  
✅ Delete button only visible to admins  
✅ Confirmation dialog prevents accidents  
✅ Success/error messages provide feedback  
✅ Auto-refresh updates the list  
✅ Backend security enforces ADMIN role  
✅ Smooth animations and transitions  

### **Security Features:**
✅ Role-based access control  
✅ JWT authentication required  
✅ Backend validation  
✅ Frontend role checking  

### **User Experience:**
✅ Clear visual feedback  
✅ Confirmation before deletion  
✅ Auto-dismiss messages  
✅ Smooth animations  
✅ No page reload needed  

---

**Your Interview Preparation Website now has complete CRUD functionality for admin users!** 🎉

- ✅ **Create** questions (Admin Panel)
- ✅ **Read** questions (All users)
- ⏳ **Update** questions (Future feature)
- ✅ **Delete** questions (Topic Page - Admin only)

