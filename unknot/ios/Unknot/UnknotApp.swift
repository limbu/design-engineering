import SwiftUI

// The app starts here. It shows one full-screen web view that holds the app's screens.
@main
struct UnknotApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color(red: 217 / 255, green: 228 / 255, blue: 230 / 255)
                    .ignoresSafeArea()
                WebView()
                    .ignoresSafeArea(.all, edges: .bottom)
            }
        }
    }
}
